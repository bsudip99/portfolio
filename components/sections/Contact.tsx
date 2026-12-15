import { FileDown } from "lucide-react";
import { profile } from "@/lib/data";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { ContactForm } from "./ContactForm";
import { LocalTime } from "./LocalTime";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-line py-28 sm:py-36">
      <div className="mx-auto grid max-w-[88rem] gap-16 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <RevealHeading
            id="contact-title"
            text="Building something that has to stay up? Let's talk."
            className="font-display text-step-4 font-semibold leading-[1.02] tracking-[-0.03em] text-balance"
          />
          <p className="mt-6 max-w-[32rem] text-muted text-pretty">
            I’m open to senior backend roles and well-scoped contract work, remote or in Kathmandu. Email is the
            fastest way to reach me.
          </p>

          <div className="mt-10">
            <CopyEmail />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <ButtonLink href={profile.socials.github} variant="ghost" target="_blank" rel="noopener noreferrer">
              <GithubIcon className="size-4" />
              GitHub
            </ButtonLink>
            <ButtonLink href={profile.socials.linkedin} variant="ghost" target="_blank" rel="noopener noreferrer">
              <LinkedinIcon className="size-4" />
              LinkedIn
            </ButtonLink>
            <ButtonLink href={profile.resume} variant="ghost" download>
              <FileDown className="size-4" aria-hidden />
              Résumé (PDF)
            </ButtonLink>
          </div>

          <p className="mt-10 text-sm text-faint">
            It’s <LocalTime /> in Kathmandu (UTC+5:45).
          </p>
        </div>

        <div className="rounded-3xl border border-line bg-surface p-6 sm:p-10 lg:col-span-6">
          <h3 className="mb-6 font-display text-step-2 font-semibold tracking-[-0.02em]">Send a message</h3>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
