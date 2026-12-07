import React from "react";
import Link from "next/link";
import { Lightbulb, ArrowRight, Target, Users, Globe, BookOpen, Layers, ShieldCheck } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { StaggerContainer, StaggerItem } from "@/components/ui/animated";

export const IMPACT_DOMAINS = [
  {
    id: 1,
    title: "Développement entrepreneurial",
    description: "Accompagner la création et la montée en puissance de projets viables et pérennes.",
    icon: Target,
  },
  {
    id: 2,
    title: "Innovation ouverte",
    description: "Stimuler la conception de nouvelles solutions adaptées aux réalités du terrain.",
    icon: Lightbulb,
  },
  {
    id: 3,
    title: "Emploi & Compétences",
    description: "Outiller les jeunes, femmes et dirigeants par des formations d'excellence.",
    icon: BookOpen,
  },
  {
    id: 4,
    title: "Développement territorial",
    description: "Valoriser le potentiel économique de la Casamance, du Sénégal et d'Afrique.",
    icon: Globe,
  },
  {
    id: 5,
    title: "Structuration des écosystèmes",
    description: "Connecter les incubateurs, universités et investisseurs dans des cadres pérennes.",
    icon: Layers,
  },
  {
    id: 6,
    title: "Politiques publiques",
    description: "Nourrir la décision publique par des études rigoureuses et des notes de plaidoyer.",
    icon: ShieldCheck,
  },
  {
    id: 7,
    title: "Collaboration multi-acteurs",
    description: "Faire émerger des consortiums solides fondés sur la co-construction d'impact.",
    icon: Users,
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
        {IMPACT_DOMAINS.map((domain) => {
          const Icon = domain.icon;
          return (
            <StaggerItem key={domain.id}>
              <div className="flex flex-col h-full p-6 rounded-2xl bg-brand-navy-surface border border-blue-900/80 hover:border-amber-400/50 transition-colors duration-300">
                <div className="inline-flex items-center justify-center size-11 rounded-xl bg-amber-500/20 text-brand-gold border border-amber-400/30 mb-4 shrink-0">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-lg font-extrabold text-white tracking-tight mb-2">
                  {domain.title}
                </h3>
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-normal flex-1">
                  {domain.description}
                </p>
              </div>
            </StaggerItem>
          );
        })}

        <StaggerItem>
          <div className="flex flex-col justify-between h-full p-6 rounded-2xl bg-brand-navy-surface border border-amber-400/40 shadow-md">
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
