import { site } from "@/data/site";
import { BackToTop } from "./BackToTop";

export function Footer() {
  return (
    <footer className="site-main">
      <div className="mx-auto w-full max-w-2xl px-6 pb-10 pt-10">
        <div className="flex flex-col gap-3 border-t border-g200 pt-5 font-mono text-[11px] uppercase tracking-wider text-g400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
