"use client";

import { Command } from "cmdk";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Contrast, Copy, FileDown, Hash, Mail } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./BrandIcons";
import { navItems, profile, projects } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { toggleTheme } from "./ThemeToggle";

export const OPEN_PALETTE = "palette:open";

export function openPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE));
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE, onOpen);
    };
  }, []);

  const run = (fn: () => void, message?: string) => {
    setOpen(false);
    // Let the dialog release focus before moving it.
    requestAnimationFrame(() => {
      fn();
      if (message) {
        setToast(message);
        setTimeout(() => setToast(null), 1800);
      }
    });
  };

  return (
    <>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <AnimatePresence>
          {open && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  className="fixed inset-0 z-[80] bg-ink/70 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              </Dialog.Overlay>
              <Dialog.Content asChild forceMount aria-describedby={undefined}>
                <motion.div
                  className="fixed left-1/2 top-[14vh] z-[90] w-[min(640px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)]"
                  initial={{ opacity: 0, y: -12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                >
                  <Dialog.Title className="sr-only">Quick navigation</Dialog.Title>
                  <Command label="Quick navigation" loop>
                    <div className="flex items-center gap-3 border-b border-line px-4">
                      <span className="shrink-0 whitespace-nowrap font-mono text-sm text-amber" aria-hidden>
                        ~/sudip $
                      </span>
                      <Command.Input
                        autoFocus
                        placeholder="Jump to a section, copy email, download résumé…"
                        className="h-14 w-full bg-transparent text-[0.95rem] text-text outline-none placeholder:text-faint"
                      />
                    </div>
                    <Command.List className="max-h-[52vh] overflow-y-auto overscroll-contain p-2">
                      <Command.Empty className="px-3 py-6 text-sm text-muted">
                        Nothing matches. Try “email”, “work” or “resume”.
                      </Command.Empty>
                      <Group heading="Go to">
                        {navItems.map((n) => (
                          <Item key={n.id} icon={<Hash />} onSelect={() => run(() => scrollToId(n.id))}>
                            {n.label}
                          </Item>
                        ))}
                      </Group>
                      <Group heading="Case studies">
                        {projects.map((p) => (
                          <Item
                            key={p.id}
                            icon={<ArrowUpRight />}
                            keywords={[p.client, ...p.stack]}
                            onSelect={() =>
                              run(() => {
                                scrollToId("work");
                                window.dispatchEvent(new CustomEvent("case:open", { detail: p.id }));
                              })
                            }
                          >
                            {p.name}
                          </Item>
                        ))}
                      </Group>
                      <Group heading="Actions">
                        <Item
                          icon={<Copy />}
                          keywords={["mail", "contact"]}
                          onSelect={() => run(() => navigator.clipboard?.writeText(profile.email), "Email copied")}
                        >
                          Copy email address
                        </Item>
                        <Item icon={<Mail />} onSelect={() => run(() => (window.location.href = `mailto:${profile.email}`))}>
                          Write an email
                        </Item>
                        <Item
                          icon={<FileDown />}
                          keywords={["cv", "resume", "pdf"]}
                          onSelect={() => run(() => window.open(profile.resume, "_blank", "noopener"))}
                        >
                          Download résumé (PDF)
                        </Item>
                        <Item icon={<Github />} onSelect={() => run(() => window.open(profile.socials.github, "_blank", "noopener"))}>
                          Open GitHub
                        </Item>
                        <Item icon={<Linkedin />} onSelect={() => run(() => window.open(profile.socials.linkedin, "_blank", "noopener"))}>
                          Open LinkedIn
                        </Item>
                        <Item icon={<Contrast />} keywords={["dark", "light", "mode"]} onSelect={() => run(toggleTheme)}>
                          Switch theme
                        </Item>
                      </Group>
                    </Command.List>
                    <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-xs text-faint">
                      <span>
                        <Kbd>↑</Kbd> <Kbd>↓</Kbd> to move, <Kbd>↵</Kbd> to run
                      </span>
                      <span>
                        <Kbd>esc</Kbd> to close
                      </span>
                    </div>
                  </Command>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[95] flex justify-center">
        <AnimatePresence>
          {toast && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="rounded-full border border-line-strong bg-surface px-4 py-2 text-sm"
            >
              {toast}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

function Group({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <Command.Group
      heading={heading}
      className="mb-1 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-faint"
    >
      {children}
    </Command.Group>
  );
}

function Item({
  children,
  icon,
  onSelect,
  keywords,
}: {
  children: ReactNode;
  icon: ReactNode;
  onSelect: () => void;
  keywords?: string[];
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      keywords={keywords}
      className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[0.95rem] text-muted data-[selected=true]:bg-surface-2 data-[selected=true]:text-text [&_svg]:size-4 [&_svg]:shrink-0 data-[selected=true]:[&_svg]:text-amber"
    >
      {icon}
      {children}
    </Command.Item>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.7rem] text-muted">{children}</kbd>;
}
