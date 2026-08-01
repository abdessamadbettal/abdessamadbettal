import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/* Inlined as a data URI: the card is rendered at build time, when the site is
   not yet serving, so a URL to /avatar-square.jpg could not be fetched. */
const avatar = `data:image/jpeg;base64,${readFileSync(
  join(process.cwd(), "public", "avatar-square.jpg"),
).toString("base64")}`;

export const alt = `${site.name} — ${site.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Share card, generated at build time. Purely typographic and monochrome, to
 * match the site — and because a link preview is read at thumbnail width, so
 * the name has to survive being 300px wide.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          color: "#0a0a0a",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 21,
              letterSpacing: 7,
              textTransform: "uppercase",
              color: "#6c6c6c",
            }}
          >
            {`${site.location.city}, ${site.location.country} · ${site.availability}`}
          </div>
          <img
            src={avatar}
            alt=""
            width={112}
            height={112}
            style={{ borderRadius: 999, objectFit: "cover" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 104,
              fontWeight: 800,
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 38,
              fontWeight: 500,
              letterSpacing: -1,
              color: "#6c6c6c",
            }}
          >
            {site.jobTitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #e4e4e4",
            paddingTop: 28,
            fontSize: 23,
            color: "#6c6c6c",
          }}
        >
          <div style={{ display: "flex" }}>
            Laravel · React · Next.js · Vue · Node · Docker · AWS
          </div>
          <div style={{ display: "flex", color: "#0a0a0a" }}>abdessamad.me</div>
        </div>
      </div>
    ),
    size,
  );
}
