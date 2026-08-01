"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useMediaQuery, useReducedMotion } from "@/lib/use-media-query";

/**
 * The portrait, rebuilt as a field of ~20k points in 3D.
 *
 * The photo is sampled on an offscreen canvas and every dark pixel becomes one
 * point — darkness drives both size and opacity, so the likeness is carried
 * entirely by density. That is why the piece can be pure black on white with
 * no greys of its own: the halftone makes the greys.
 *
 * Displacement happens in the vertex shader against a single mouse uniform,
 * so pushing 20k points around costs one uniform write per frame instead of
 * 20k position writes in JavaScript.
 */

const SAMPLE = 168; // grid resolution the photo is reduced to
const PLANE = 5.2; // world size of the portrait
const WHITE_CUTOFF = 0.88; // above this luminance a pixel is background

/**
 * The source photo is a passport crop, cut flat across the chest. Left alone,
 * the torso renders as a black slab with a hard bottom edge and the figure
 * looks amputated. From this fraction down the rows, points are dropped at
 * random so the shoulders dissolve into the page instead.
 */
const DISSOLVE_FROM = 0.66;

/** How much of the intro each point can be delayed by, as a fraction of it. */
const MAX_STAGGER = 0.4;
/** Seconds from first paint to the portrait being fully assembled. */
const ASSEMBLE_SECONDS = 2.6;

type Sampled = {
  positions: Float32Array;
  darkness: Float32Array;
  scatter: Float32Array;
  seeds: Float32Array;
  count: number;
};

/** Reads the image once and reduces it to point attributes. */
function usePhotoPoints(src: string) {
  const [data, setData] = useState<Sampled | null>(null);

  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = src;

    image.decode().then(
      () => {
        if (cancelled) return;

        const canvas = document.createElement("canvas");
        canvas.width = SAMPLE;
        canvas.height = SAMPLE;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) return;

        context.drawImage(image, 0, 0, SAMPLE, SAMPLE);
        const pixels = context.getImageData(0, 0, SAMPLE, SAMPLE).data;

        const positions: number[] = [];
        const darkness: number[] = [];
        const scatter: number[] = [];
        const seeds: number[] = [];

        for (let y = 0; y < SAMPLE; y++) {
          for (let x = 0; x < SAMPLE; x++) {
            const i = (y * SAMPLE + x) * 4;
            // Rec. 709 luma — the perceptual weighting, not a flat average.
            const luma =
              (0.2126 * pixels[i] +
                0.7152 * pixels[i + 1] +
                0.0722 * pixels[i + 2]) /
              255;

            if (luma > WHITE_CUTOFF) continue; // drop the white studio backdrop

            // Vertical dissolve, baked in here rather than in the shader: it
            // never changes, and `Math.random` gives a cleaner scatter than a
            // hash in GLSL, which bands into visible vertical streaks.
            const row = y / (SAMPLE - 1);
            if (row > DISSOLVE_FROM) {
              const keep = 1 - (row - DISSOLVE_FROM) / (1 - DISSOLVE_FROM);
              if (Math.random() > keep) continue;
            }

            positions.push(
              (x / (SAMPLE - 1) - 0.5) * PLANE,
              -(y / (SAMPLE - 1) - 0.5) * PLANE,
              0,
            );
            darkness.push(1 - luma);
            // Where each point starts, as a fraction of the screen rather than
            // fixed world units — the shader scales this by the live viewport
            // so the opening scatter fills any display, phone to ultrawide.
            scatter.push(
              Math.random() - 0.5,
              Math.random() - 0.5,
              Math.random() - 0.5,
            );
            // Per-point delay, so the portrait resolves out of the noise
            // gradually instead of every dot landing on the same frame.
            seeds.push(Math.random());
          }
        }

        setData({
          positions: new Float32Array(positions),
          darkness: new Float32Array(darkness),
          scatter: new Float32Array(scatter),
          seeds: new Float32Array(seeds),
          count: darkness.length,
        });
      },
      () => {
        /* Image failed to decode — the poster stays, nothing renders. */
      },
    );

    return () => {
      cancelled = true;
    };
  }, [src]);

  return data;
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2  uMouse;
  uniform float uRadius;
  uniform float uPush;
  uniform float uSize;
  uniform float uProgress;
  uniform float uScale;
  uniform float uFit;
  uniform vec3  uSpread;
  uniform vec2  uOffset;
  uniform float uStagger;

  attribute float aDark;
  attribute vec3  aScatter;
  attribute float aSeed;

  varying float vDark;
  varying float vSettled;

  void main() {
    // Per-point delay: every dot runs the same trip on its own clock, so the
    // face emerges out of the noise instead of snapping into place at once.
    float delay = aSeed * uStagger;
    float t = clamp((uProgress - delay) / max(1.0 - delay, 0.001), 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t); // smoothstep ease

    // Start: scattered across the whole viewport. aScatter is normalised to
    // [-0.5, 0.5], and uSpread is the live viewport, so the opening state
    // covers the screen at any size rather than a fixed world-space box.
    vec3 start = aScatter * uSpread;

    // End: the portrait, fitted to its region and moved there. Until t hits 1
    // the image genuinely has no place on screen — that is the point.
    vec3 target = vec3(position.xy * uFit + uOffset, position.z);

    vec3 pos = mix(start, target, t);

    // Cursor repulsion, faded in with t so the drifting scatter is not also
    // being carved at by a cursor that has nothing to push against yet.
    float dist = distance(pos.xy, uMouse);
    float fall = (1.0 - smoothstep(0.0, uRadius, dist)) * t;
    vec2  away = normalize(pos.xy - uMouse + vec2(0.0001));
    pos.xy += away * fall * uPush;
    pos.z  += fall * uPush * 1.35;

    // Ambient breathing so the surface is never completely still.
    pos.z += sin(uTime * 0.6 + pos.x * 1.4) * cos(uTime * 0.45 + pos.y * 1.2) * 0.07;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    // The photo's tones bunch in the middle, so stretch them before they reach
    // the dot size — otherwise the whole portrait reads as one flat grey mass.
    float tone = smoothstep(0.10, 0.78, aDark);

    // uSize is a diameter in *world* units and uScale converts world units to
    // device pixels at unit depth, so the halftone holds the same density
    // whether the canvas is 350px tall on a phone or 1100px on a desktop.
    // Scattered dots are smaller, so the opening reads as dust, not static.
    gl_PointSize =
      uSize * uFit * (0.22 + tone * 1.05) * uScale / -mv.z * mix(0.5, 1.0, t);

    vDark = tone;
    vSettled = t;
  }
`;

const fragmentShader = /* glsl */ `
  varying float vDark;
  varying float vSettled;

  void main() {
    // Round the square point sprite, with a hair of edge softening.
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.4, d);

    // Dots are solid black; tone is carried by their size, not their opacity.
    // Only the very lightest are faded, so highlights dissolve instead of
    // ending on a hard edge.
    alpha *= mix(0.35, 1.0, smoothstep(0.0, 0.25, vDark));

    // Scattered dots stay faint. They cross the headline during the intro, and
    // black-on-black would cost more in legibility than the effect is worth.
    alpha *= mix(0.28, 1.0, vSettled);

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(0.04, 0.04, 0.04, alpha);
  }
`;

function Portrait({
  src,
  reduced,
  wide,
}: {
  src: string;
  reduced: boolean;
  /** True once the layout puts the portrait in its own right-hand column. */
  wide: boolean;
}) {
  const data = usePhotoPoints(src);
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  // Stamped on the first frame after the points exist, so the intro is timed
  // from when it can actually be seen rather than from page load.
  const startedAt = useRef<number | null>(null);

  // Pointer is read from `window`, not the canvas: the headline sits on top of
  // the scene, so canvas-level pointer events never fire over most of it.
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(999, 999) },
      uRadius: { value: 1.5 },
      uPush: { value: 0.55 },
      // Grid spacing is PLANE / SAMPLE; a hair over that so the darkest
      // regions close up into solid black while mid-tones stay as dots.
      uSize: { value: (PLANE / SAMPLE) * 1.15 },
      uProgress: { value: 0 },
      uScale: { value: 500 },
      uFit: { value: 1 },
      uSpread: { value: new THREE.Vector3(12, 12, 6) },
      uOffset: { value: new THREE.Vector2(0, 0) },
      uStagger: { value: MAX_STAGGER },
    }),
    [],
  );

  useFrame((state, delta) => {
    const material = materialRef.current;
    const points = pointsRef.current;
    if (!material || !points) return;

    const u = material.uniforms;

    // Device pixels per world unit at unit depth, for the point-size formula.
    const camera = state.camera as THREE.PerspectiveCamera;
    u.uScale.value =
      (state.size.height * state.gl.getPixelRatio()) /
      (2 * Math.tan((camera.fov * Math.PI) / 360));

    // Opening scatter covers the whole viewport, slightly overflowing it so
    // dots also drift in from beyond the edges.
    u.uSpread.value.set(viewport.width * 1.15, viewport.height * 1.15, 6);

    // The portrait's region: the right-hand column on a wide screen, the upper
    // band on a narrow one. Everything below derives from this, so the layout
    // lives in one place.
    const region = wide
      ? { width: viewport.width * 0.48, x: viewport.width * 0.26, y: 0 }
      : { width: viewport.width, x: 0, y: viewport.height * 0.24 };

    // Shrink to fit that region, with a margin, so the widest part of the
    // figure — the shoulders — is never cut off.
    const fit = Math.min(
      1,
      (Math.min(region.width, viewport.height) * 0.94) / PLANE,
    );
    u.uFit.value = fit;

    // Then clamp the move into that region against the frame itself. Without
    // this, a portrait-shaped screen wide enough to allow a large fit gets
    // nudged far enough up that the head leaves the top of the canvas.
    const half = (PLANE * fit) / 2;
    const limit = (value: number, extent: number) =>
      THREE.MathUtils.clamp(value, -(extent / 2 - half), extent / 2 - half);

    u.uOffset.value.set(
      limit(region.x, viewport.width),
      limit(region.y, viewport.height),
    );

    // Linear progress on a real clock, so it actually reaches 1 — an
    // exponential approach never does, and the staggered points at the end of
    // the queue would never finish arriving.
    if (reduced) {
      u.uProgress.value = 1;
    } else {
      startedAt.current ??= state.clock.elapsedTime;
      u.uProgress.value = Math.min(
        1,
        (state.clock.elapsedTime - startedAt.current) / ASSEMBLE_SECONDS,
      );
    }

    if (reduced) {
      u.uMouse.value.set(999, 999);
      points.rotation.set(0, 0, 0);
      return;
    }

    u.uTime.value = state.clock.elapsedTime;

    // Convert the normalised pointer into the scene's world units.
    const target = new THREE.Vector2(
      (pointer.current.x * viewport.width) / 2,
      (pointer.current.y * viewport.height) / 2,
    );
    u.uMouse.value.lerp(target, 0.12);

    // A slight tilt toward the cursor is what sells the depth.
    points.rotation.y = THREE.MathUtils.damp(
      points.rotation.y,
      pointer.current.x * 0.3,
      3,
      delta,
    );
    points.rotation.x = THREE.MathUtils.damp(
      points.rotation.x,
      -pointer.current.y * 0.22,
      3,
      delta,
    );
  });

  if (!data) return null;

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[data.positions, 3]}
        />
        <bufferAttribute attach="attributes-aDark" args={[data.darkness, 1]} />
        <bufferAttribute attach="attributes-aScatter" args={[data.scatter, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[data.seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

export default function PhotoParticles({
  src = "/profile.jpg",
  className,
}: {
  src?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  // Matches the `lg` breakpoint, where the hero splits into two columns.
  const wide = useMediaQuery("(min-width: 1024px)");

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 7], fov: 45 }}
        // Reduced motion gets a single static render instead of a live loop.
        frameloop={reduced ? "demand" : "always"}
      >
        <Portrait src={src} reduced={reduced} wide={wide} />
      </Canvas>
    </div>
  );
}
