import Image from "next/image";
import { ArrowDown, FileDown } from "lucide-react";
import { profile } from "@/lib/data";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "@/components/canvas/HeroVisual";
import { EventStream } from "./EventStream";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 sm:pt-36">
      <div className="map-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto grid max-w-[88rem] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h1 id="hero-title" className="font-display">
            <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 font-sans text-sm font-normal text-muted">
              <span className="size-1.5 rounded-full bg-teal" aria-hidden />
              {profile.name}, senior backend engineer
            </span>
            <span className="block text-step-5 font-semibold leading-[0.98] tracking-[-0.035em] text-balance">
              {profile.headline}
            </span>
          </h1>
        </div>

        <div className="lg:col-span-4 lg:pb-2">
          <div className="mb-6 flex items-center gap-4">
            <Image
              src={profile.avatar}
              alt={`${profile.name} — ${profile.role}`}
              width={80}
              height={80}
              priority
              className="size-20 shrink-0 rounded-full bg-surface object-cover ring-1 ring-line-strong"
            />
            <div className="min-w-0">
              <p className="font-display text-base font-medium text-text">{profile.location}</p>
              <p className="mt-0.5 text-sm text-muted">
                {profile.yearsExperience}+ yrs · Metalogic (Eyaatri)
              </p>
            </div>
          </div>
          <p className="max-w-[34rem] text-step-1 leading-relaxed text-muted text-pretty">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#work">
              See the work
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
            </ButtonLink>
            <ButtonLink href={profile.resume} variant="ghost" download>
              <FileDown className="size-4" aria-hidden />
              Download résumé
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* The route band: Kathmandu (east) to Pokhara (west), north up */}
      <div className="relative mx-auto mt-14 max-w-[110rem] sm:mt-16">
        <div className="relative h-[min(58vw,22rem)] w-full sm:h-[min(42vw,30rem)] [mask-image:linear-gradient(to_bottom,black_75%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent),linear-gradient(to_bottom,black_75%,transparent)] lg:[mask-composite:intersect]">
          <HeroVisual />
        </div>
        <div className="relative z-10 mx-5 -mt-4 sm:mx-8 lg:absolute lg:right-10 lg:top-0 lg:mx-0 lg:mt-0 lg:w-[23rem]">
          <EventStream />
        </div>
        <p className="mx-5 mt-4 text-xs text-faint sm:mx-8 lg:absolute lg:bottom-12 lg:left-10 lg:mx-0 lg:mt-0">
          Kathmandu to Pokhara, about 200 km. The route the tracking chain was tested on.
        </p>
      </div>
    </section>
  );
}
