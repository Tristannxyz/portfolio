import { personalInfo } from "../data/content";

/**
 * Minimalist light-mode footer matching the reference site.
 */
export function Footer() {
  return (
    <footer className="bg-white px-[5%] lg:px-[10%] pb-10 pt-4 text-zinc-500">
      <div className="mx-auto max-w-7xl border-t border-zinc-200 pt-8 text-center">
        <p className="text-xs sm:text-sm font-medium">
          {personalInfo.copyright}
        </p>
      </div>
    </footer>
  );
}
