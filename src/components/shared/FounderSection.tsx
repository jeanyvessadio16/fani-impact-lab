import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { FOUNDER_INFO } from "@/data/about";
import { Section, SectionHeader } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn, ScaleIn } from "@/components/ui/animated";

export default function FounderSection() {
  return (
    <Section
      id="fondatrice"
      tone="surface"
      containerClassName="flex flex-col gap-12"
    >
      <SectionHeader
        badge="L'Expertise qui Nous Porte"
        title={
          <>
            La <span className="text-brand-blue">Fondatrice</span>
          </>
        }
        subtitle="FANI IMPACT LAB s'appuie sur plus de 20 ans d'expertise stratégique et d'engagement écosystémique au service des territoires africains."
        className="max-w-2xl"
      />

      {/* Layout Profil */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Photo */}
        <ScaleIn delay={0.1} className="lg:col-span-5">
          <div className="relative group max-w-md mx-auto lg:mx-0">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-background shadow-xl aspect-[4/5]">
              <Image
                src={FOUNDER_INFO.image}
                alt={`Portrait de ${FOUNDER_INFO.name}, ${FOUNDER_INFO.role} de FANI IMPACT LAB`}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 90vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent opacity-75" />
            </div>

            <div className="absolute bottom-4 left-4 right-4 sm:right-auto px-4 py-2.5 rounded-xl bg-background/95 backdrop-blur-md border border-border shadow-md">
              <p className="text-xs font-bold text-brand-navy">
                20+ ans d&apos;expertise écosystémique
              </p>
            </div>
          </div>
        </ScaleIn>

        {/* Bio & parcours */}
        <FadeIn direction="left" delay={0.2} className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {FOUNDER_INFO.name}
            </h3>
            <p className="text-brand-blue font-bold text-sm tracking-wide">
              {FOUNDER_INFO.title}
            </p>
            <div className="h-0.5 w-12 rounded-full bg-gradient-to-r from-brand-gold to-brand-green-light mt-2" />
          </div>

          <div className="flex flex-col gap-4 text-stone-800 text-base leading-relaxed font-normal">
            {FOUNDER_INFO.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 mt-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
              Engagements & Réalisations Clés
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FOUNDER_INFO.skills.map((skill, index) => (
                <div key={index} className="flex items-start gap-2.5 text-xs font-semibold text-stone-800 bg-background p-3 rounded-xl border border-border">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-green shrink-0 mt-1.5" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border">
            {FOUNDER_INFO.linkedinUrl && (
              <a
                href={FOUNDER_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 min-h-[44px] px-5 rounded-xl bg-[#0A66C2] hover:bg-[#084e96] text-white text-sm font-semibold shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <SocialIcon name="linkedin" className="size-4" />
                <span>Profil LinkedIn</span>
              </a>
            )}

            <Link
              href="/contact?type=Conseil%20strat%C3%A9gique"
              className={buttonVariants({
                variant: "primary",
                size: "md",
              })}
            >
              <span>Échanger avec la fondatrice</span>
              <ArrowRight className="size-4 text-brand-gold" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
