import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="inverted">
      <div className="mx-auto flex w-full max-w-352 flex-col gap-3 border-t border-hairline-invert px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p className="font-mono text-xs text-faint">
          © {new Date().getFullYear()} {site.name}
        </p>
        <p className="font-mono text-xs text-faint">
          {site.location.city}, {site.location.country}
        </p>
      </div>
    </footer>
  );
}
