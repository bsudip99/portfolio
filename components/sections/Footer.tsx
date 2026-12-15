import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-faint sm:px-8">
        <p>
          © 2026 {profile.name}. {profile.location}.
        </p>
        <p>
          Press <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-xs">⌘K</kbd> or{" "}
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-xs">Ctrl K</kbd> to get around.
        </p>
      </div>
    </footer>
  );
}
