import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { StaggerContainer, StaggerItem } from "@/components/ui/animated";

export const IMPACT_DOMAINS = [
  {
    id: 1,
    title: "Développement entrepreneurial",
    description: "Accompagner la création et la montée en puissance de projets viables et pérennes.",
  },
  {
    id: 2,
    title: "Innovation ouverte",
    description: "Stimuler la conception de nouvelles solutions adaptées aux réalités du terrain.",
  },
  {
    id: 3,
    title: "Emploi & Compétences",
    description: "Outiller les jeunes, femmes et dirigeants par des formations d'excellence.",
  },
  {
    id: 4,
    title: "Développement territorial",
    description: "Valoriser le potentiel économique de la Casamance, du Sénégal et d'Afrique.",
  },
  {
    id: 5,
    title: "Structuration des écosystèmes",
    description: "Connecter les incubateurs, universités et investisseurs dans des cadres pérennes.",
  },
  {
    id: 6,
    title: "Politiques publiques",
    description: "Nourrir la décision publique par des études rigoureuses et des notes de plaidoyer.",
  },
  {
    id: 7,
    title: "Collaboration multi-acteurs",
    description: "Faire émerger des consortiums solides fondés sur la co-construction d'impact.",
  },
];

export default function ImpactAmbitionSection() {
  return (
    <Section
      id="notre-ambition-impact"
      tone="navy"
      containerClassName="flex flex-col gap-12"
    >
      <SectionHeader
        badge="Engagements & Horizons"
        title={
          <>
            Notre ambition <span className="text-brand-gold">d&apos;impact</span>
          </>
        }
        subtitle="FIL déploie un cadre de mesure d'impact rigoureux, adossé à plus de 20 ans d'expertise terrain, autour de 7 axes de transformation stratégique."
        align="center"
        tone="dark"
      />

      {/* Grille des axes d'impact (7 axes + 1 carte CTA pour une grille 4x2 équilibrée) */}
      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {IMPACT_DOMAINS.map((domain) => (
          <StaggerItem key={domain.id}>
            <div className="flex flex-col h-full p-6 rounded-2xl bg-brand-navy-surface border border-brand-navy-border hover:border-brand-green-light/60 transition-colors duration-300">
              <span className="text-xs font-mono font-bold text-brand-green-light tabular-nums mb-3">
                0{domain.id}
              </span>
              <h3 className="text-lg font-extrabold text-white tracking-tight mb-2">
                {domain.title}
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-normal flex-1">
                {domain.description}
              </p>
            </div>
          </StaggerItem>
        ))}

        <StaggerItem>
          <div className="flex flex-col justify-between h-full p-6 rounded-2xl bg-brand-navy-surface border border-brand-gold/50 shadow-md">
            <div>
              <Badge variant="dark" className="px-2.5 py-1 mb-4">
                Passer à l&apos;action
              </Badge>
              <h3 className="text-lg font-extrabold text-white tracking-tight mb-2">
                Un projet à impact ?
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-normal">
                Transformons ensemble vos ambitions territoriales et stratégiques en réalisations mesurables.
              </p>
            </div>

            <Link
              href="/contact"
              className={buttonVariants({
                variant: "accent",
                size: "md",
                className: "mt-5 w-full hover:scale-[1.02] focus-visible:ring-offset-brand-navy-surface",
              })}
            >
              <span>Échanger avec FIL</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </StaggerItem>
      </StaggerContainer>
    </Section>
  );
}
