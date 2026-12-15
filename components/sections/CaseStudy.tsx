"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, X } from "lucide-react";
import { experience, type Project } from "@/lib/data";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";

export function CaseStudy({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const role = project ? experience.find((r) => r.id === project.roleId) : null;

  return (
    <Dialog.Root open={!!project} onOpenChange={(o) => !o && onClose()}>
      <AnimatePresence>
        {project && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[80] bg-ink/75 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount>
              <motion.div
                data-lenis-prevent
                className="fixed inset-x-0 bottom-0 z-[90] max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-3xl border border-line-strong bg-surface sm:inset-x-auto sm:left-1/2 sm:top-1/2 sm:bottom-auto sm:w-[min(56rem,calc(100vw-3rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
              >
                <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-line bg-surface/90 px-6 py-5 backdrop-blur sm:px-10">
                  <div>
                    <p className="text-sm text-amber">{project.kind}</p>
                    <Dialog.Title className="mt-1 font-display text-step-3 font-semibold tracking-[-0.02em]">
                      {project.name}
                    </Dialog.Title>
                    <p className="mt-1 text-sm text-faint">
                      {project.client}, {project.year}
                      {role ? `, at ${role.company}` : ""}
                    </p>
                  </div>
                  <Dialog.Close
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-text"
                    aria-label="Close case study"
                  >
                    <X className="size-4" aria-hidden />
                  </Dialog.Close>
                </div>

                <div className="space-y-10 px-6 py-8 sm:px-10 sm:py-10">
                  <Dialog.Description className="max-w-[44rem] text-step-1 leading-snug text-text text-pretty">
                    {project.tagline}
                  </Dialog.Description>

                  <div className="grid gap-10 md:grid-cols-5">
                    <section className="md:col-span-2">
                      <h3 className="mb-3 text-sm font-medium text-teal">The problem</h3>
                      <p className="leading-relaxed text-muted text-pretty">{project.problem}</p>
                    </section>
                    <section className="md:col-span-3">
                      <h3 className="mb-3 text-sm font-medium text-teal">What I built</h3>
                      <ol className="space-y-3">
                        {project.solution.map((s, i) => (
                          <li key={s} className="flex gap-3 leading-relaxed text-muted">
                            <span className="mt-0.5 font-mono text-xs text-amber">{i + 1}</span>
                            <span className="text-pretty">{s}</span>
                          </li>
                        ))}
                      </ol>
                    </section>
                  </div>

                  {project.architecture && (
                    <section>
                      <h3 className="mb-4 text-sm font-medium text-teal">How data moves</h3>
                      <div className="rounded-2xl border border-line bg-ink p-4 sm:p-6">
                        <ArchitectureDiagram arch={project.architecture} />
                      </div>
                    </section>
                  )}

                  <section>
                    <h3 className="mb-3 text-sm font-medium text-teal">Worth knowing</h3>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {project.highlights.map((h) => (
                        <li key={h} className="rounded-xl border border-line p-4 text-[0.95rem] leading-relaxed text-muted text-pretty">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
                    <div>
                      <h3 className="mb-3 text-sm font-medium text-teal">Stack</h3>
                      <ul className="flex flex-wrap gap-2">
                        {project.stack.map((s) => (
                          <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {project.links?.length ? (
                      <ul className="flex gap-2">
                        {project.links.map((l) => (
                          <li key={l.href}>
                            <a
                              href={l.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-amber px-4 py-2 text-sm font-medium text-amber-ink"
                            >
                              {l.label}
                              <ExternalLink className="size-3.5" aria-hidden />
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
