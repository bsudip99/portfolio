"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Command } from "lucide-react";
import { navItems, profile } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { openPalette } from "@/components/ui/CommandPalette";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const mac = useSyncExternalStore(
    () => () => {},
    () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent),
    () => true,
  );
  const [active, setActive] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev + 4);
    if (y < prev - 4) setHidden(false);
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      animate={{ y: hidden ? -88 : 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 34 }}
    >
      <div
        className={`mx-auto mt-3 flex max-w-[88rem] items-center justify-between gap-4 rounded-full px-3 py-2 transition-[background-color,border-color,box-shadow] duration-300 sm:mx-4 lg:mx-auto lg:w-[calc(100%-3rem)] ${
          scrolled ? "glass border border-line shadow-[0_10px_40px_-20px_rgb(0_0_0/0.5)]" : "border border-transparent"
        }`}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("top");
          }}
          className="flex items-center gap-2.5 rounded-full px-3 py-1.5 font-display text-[1.05rem] font-semibold tracking-tight"
        >
          <span className="relative grid size-3 place-items-center" aria-hidden>
            <span className="absolute size-3 rounded-full border border-teal" />
            <span className="size-1.5 rounded-full bg-amber" />
          </span>
          {profile.name}
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(n.id);
                  }}
                  aria-current={active === n.id ? "true" : undefined}
                  className="relative rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-text aria-[current]:text-text"
                >
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="flex h-10 items-center gap-2 rounded-full border border-line px-3.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-text"
            aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}
          >
            <span className="sr-only">Open quick navigation</span>
            <span className="md:hidden">Menu</span>
            <span className="hidden items-center gap-1 md:flex">
              {mac ? <Command className="size-3.5" aria-hidden /> : <span className="text-xs">Ctrl</span>}
              <span className="text-xs">K</span>
            </span>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}
