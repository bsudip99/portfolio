import { workflow } from "@/lib/data";
import { RevealHeading } from "@/components/ui/RevealHeading";

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="relative border-t border-line py-28 sm:py-36">
      <div className="mx-auto grid max-w-[88rem] gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <RevealHeading
            id="approach-title"
            text="Agents write the code. I decide what ships."
            className="font-display text-step-4 font-semibold leading-[1.02] tracking-[-0.03em] text-balance"
          />
          <p className="mt-6 max-w-[30rem] text-muted text-pretty">
            I work with AI coding agents every day at Eyaatri. Speed comes from the agents; correctness comes from
            the process around them. This is the loop every change goes through.
          </p>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:col-span-7">
          {workflow.map((step, i) => (
            <li key={step.title} className="flex flex-col bg-ink p-7 sm:p-8">
              <span className="font-mono text-sm text-amber" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 font-display text-step-2 font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted text-pretty">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
