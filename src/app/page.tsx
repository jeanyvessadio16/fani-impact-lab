import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/service";
import { OUR_METHOD } from "@/data/about";
import WhyChooseUsSection from "@/components/shared/WhyChooseUsSection";
import ImpactAmbitionSection from "@/components/shared/ImpactAmbitionSection";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/ui/page-hero";
import { MetricsBar, type MetricItem } from "@/components/ui/metrics-bar";
import { Section, SectionHeader } from "@/components/ui/section";
import { CtaBanner } from "@/components/ui/cta-banner";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animated";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const HOME_METRICS: MetricItem[] = [
  {
    label: "Expérience terrain",
    value: "20+ ans",
    detail: "D'expertise en entrepreneuriat, conseil stratégique et innovation en Afrique.",
  },
  {
    label: "Offre intégrée",
    value: "4 pôles",
    detail: "Advisory, Écosystèmes, Academy et Research au service de votre impact.",
  },
  {
    label: "Plaidoyer & cadre",
    value: "Startup Act",
    detail: "Contribution active au plaidoyer entrepreneurial au Sénégal.",
  },
  {
    label: "Réactivité",
    value: "24 à 48h",
    detail: "Délai de réponse garanti pour étudier chaque projet ou demande.",
  },
];

export const metadata: Metadata = {
  title: "FANI IMPACT LAB | Cabinet de Conseil Stratégique & Innovation",
  description:
    "Nous accompagnons les entrepreneurs, organisations et acteurs des écosystèmes dans la conception de stratégies, la structuration de leurs initiatives et la création d'un impact durable en Afrique.",
  keywords: [
    "FANI IMPACT LAB",
    "Cabinet de conseil stratégique Sénégal",
    "Conseil stratégique Afrique",
    "Innovation Sénégal",
    "Entrepreneuriat Sénégal",
    "Écosystèmes entrepreneuriaux",
    "Accompagnement entrepreneurs Ziguinchor",
    "Développement territorial Casamance",
    "Recherche et politiques publiques",
    "Formation entrepreneuriat Sénégal",
    "Fatoumata Niang",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "FANI IMPACT LAB | Transformer les idées en impact.",
    description:
      "Nous accompagnons les entrepreneurs, organisations et acteurs des écosystèmes dans la conception de stratégies et la création d'un impact durable en Afrique.",
    url: "https://fanimpactlab.vercel.app",
    images: [
      {
        url: "/logo/Logo-FANI-Impact-Lab.png",
        width: 1536,
        height: 1024,
        alt: "FANI IMPACT LAB - Conseil Stratégique & Innovation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FANI IMPACT LAB | Transformer les idées en impact.",
    description:
      "Nous accompagnons les entrepreneurs, organisations et acteurs des écosystèmes dans la conception de stratégies et la création d'un impact durable en Afrique.",
    images: ["/logo/Logo-FANI-Impact-Lab.png"],
  },
};

export default function Home() {
  return (
    <main id="main-content" className="relative flex-1 bg-background">
      {/* 1. HERO SECTION */}
      <PageHero
        size="home"
        imageSrc="/images/bg-fil.jpg"
        title={
          <>
            Transformer les idées en <span className="text-brand-gold">impact.</span>
          </>
        }
        description="Nous accompagnons les entrepreneurs, organisations et acteurs des écosystèmes dans la conception de stratégies, la structuration de leurs initiatives et la création d'un impact durable en Afrique."
        highlights={[
          "Réponse garantie sous 24 à 48h",
          "Accompagnement sur-mesure",
          "Ancrage Sénégal & Afrique de l'Ouest",
        ]}
      >
        <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
          <Link
            href="/contact"
            className={buttonVariants({
              variant: "accent",
              size: "lg",
              className: "hover:scale-[1.02]",
            })}
          >
            <span>Parler de votre projet</span>
          </Link>

          <Link
            href="/nos-expertises"
            className={buttonVariants({
              variant: "outline-dark",
              size: "lg",
            })}
          >
            Découvrir nos expertises
          </Link>
        </div>
      </PageHero>

      {/* 2. BANDEAU CHIFFRES CLÉS & RÉASSURANCE */}
      <MetricsBar items={HOME_METRICS} />

      {/* 3. NOS EXPERTISES (4 PÔLES) */}
      <Section id="nos-expertises" tone="surface" containerClassName="flex flex-col gap-14">
        <SectionHeader
          badge="Nos Pôles d'Excellence"
          title={
            <>
              Nos <span className="text-brand-blue">expertises</span>
            </>
          }
          subtitle="Une offre structurée autour de quatre grands pôles complémentaires au service des décideurs, entrepreneurs et institutions."
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <StaggerItem key={service.id}>
              <Card className="group relative transition-all duration-300 hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 focus-within:ring-2 focus-within:ring-ring h-full justify-between">
                <CardHeader>
                  <span className="text-xs font-mono text-muted-foreground font-bold tabular-nums mb-1">
                    0{service.id} — Pôle
                  </span>
                  <CardTitle>{service.title}</CardTitle>
                  <p className="text-xs font-semibold text-brand-gold-text leading-snug">
                    {service.tagline}
                  </p>
                  <div className="h-0.5 w-8 rounded-full bg-gradient-to-r from-brand-gold to-brand-green-light transition-all duration-300 group-hover:w-14 mt-2" />
                </CardHeader>

                <CardContent className="flex-1 pt-2">
                  <ul className="flex flex-col gap-2.5">
                    {service.domains.slice(0, 4).map((domain, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs font-semibold text-stone-800">
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-green shrink-0" />
                        <span>{domain}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="py-3.5">
                  <Link
                    href={`/nos-expertises#${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue group-hover:text-brand-gold-text transition-colors w-full justify-between after:absolute after:inset-0 focus-visible:outline-none rounded"
                  >
                    <span>{service.ctaText}</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardFooter>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* 4. NOTRE VISION & MÉTHODE LE FIL */}
      <Section tone="white" containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <FadeIn direction="right" className="lg:col-span-6 flex flex-col gap-5">
          <Badge variant="light">Notre Vision & Méthode</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
            Construire des écosystèmes capables de{" "}
            <span className="text-brand-blue">transformer durablement</span> les territoires.
          </h2>
          <p className="text-base sm:text-lg text-stone-700 font-medium leading-relaxed">
            Chez FANI IMPACT LAB, nous croyons que les grands défis ne peuvent pas être résolus isolément. La collaboration entre entrepreneurs, institutions, investisseurs, collectivités, chercheurs et partenaires constitue l&apos;unique levier pour démultiplier l&apos;impact.
          </p>
          <div className="pt-2">
            <Link
              href="/a-propos"
              className={buttonVariants({
                variant: "primary",
                size: "md",
                className: "hover:scale-[1.02]",
              })}
            >
              <span>Découvrir FANI IMPACT LAB</span>
              <ArrowRight className="size-4 text-brand-gold" />
            </Link>
          </div>
        </FadeIn>

        <FadeIn direction="left" delay={0.15} className="lg:col-span-6 flex flex-col gap-4">
          {OUR_METHOD.steps.map((step, idx) => {
            const badgeStyles = [
              "bg-brand-navy text-white",
              "bg-brand-gold text-brand-navy",
              "bg-brand-green text-white",
            ];
            return (
              <div
                key={step.id}
                className="flex items-start gap-4 p-5 sm:p-6 rounded-2xl border border-border bg-surface/70 shadow-2xs"
              >
                <div className={`size-12 rounded-xl font-extrabold text-xl flex items-center justify-center shrink-0 shadow-xs ${badgeStyles[idx] ?? "bg-brand-navy text-brand-gold"}`}>
                  {step.letter}
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-lg font-extrabold text-foreground tracking-tight">
                      {step.title}
                    </h3>
                    <span className="text-xs font-mono font-bold text-muted-foreground">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-gold-text">
                    {step.subtitle}
                  </p>
                  <p className="text-sm text-stone-700 leading-relaxed mt-1">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </FadeIn>
      </Section>

      {/* 5. POURQUOI CHOISIR FANI IMPACT LAB */}
      <WhyChooseUsSection />

      {/* 6. NOTRE AMBITION D'IMPACT */}
      <ImpactAmbitionSection />

      {/* 7. ANCRAGE TERRITORIAL & CONTACT RAPIDE */}
      <Section id="ancrage-territorial" tone="white" containerClassName="flex flex-col gap-12">
        <SectionHeader
          badge="Ancrage Local & Rayonnement Africain"
          title={
            <>
              Où nous <span className="text-brand-blue">trouver</span>
            </>
          }
          subtitle="Basé à Ziguinchor (Casamance, Sénégal), FANI IMPACT LAB opère au cœur des réalités territoriales de l'Afrique de l'Ouest."
        />

        <Card className="flex flex-col lg:flex-row bg-surface/70 rounded-3xl shadow-sm p-8 sm:p-10 gap-8 items-start lg:items-center justify-between">
          <div className="flex-1 flex flex-col gap-4">
            <Badge variant="success" className="px-3 py-1">
              Réponse sous 24 à 48h ouvrées
            </Badge>
            <h3 className="text-2xl font-extrabold text-foreground tracking-tight">
              Siège & Bureau Régional
            </h3>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
              Santhiaba, Ziguinchor — Région de la Casamance, Sénégal.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3 py-1 rounded-full bg-brand-blue-soft text-brand-blue font-bold text-xs">
                Ziguinchor
              </span>
              <span className="px-3 py-1 rounded-full bg-brand-blue-soft text-brand-blue font-bold text-xs">
                Casamance
              </span>
              <span className="px-3 py-1 rounded-full bg-brand-blue-soft text-brand-blue font-bold text-xs">
                Sénégal
              </span>
              <span className="px-3 py-1 rounded-full bg-brand-green-soft text-brand-green font-bold text-xs">
                Afrique de l&apos;Ouest
              </span>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full lg:w-auto">
            <Link
              href="/contact"
              className={buttonVariants({
                variant: "primary",
                size: "lg",
                className: "w-full sm:w-auto shadow-md hover:scale-[1.02]",
              })}
            >
              <span>Entrer en contact</span>
              <ArrowRight className="size-4 text-brand-gold" />
            </Link>

            <a
              href="https://wa.me/221786032020"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-12 min-h-[48px] inline-flex items-center justify-center gap-2 px-6 rounded-xl bg-success hover:bg-emerald-900 text-white text-sm font-bold shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success focus-visible:ring-offset-2"
            >
              WhatsApp direct
            </a>
          </div>
        </Card>
      </Section>

      {/* 8. CTA FINAL */}
      <CtaBanner
        badge="Co-construisons l'Avenir"
        title={
          <>
            Prêt à transformer vos idées en <span className="text-brand-gold">impact durable ?</span>
          </>
        }
        description="Que vous soyez entrepreneur, décideur institutionnel, bailleur ou responsable territorial, échangeons sur vos enjeux stratégiques."
        ctaLabel="Parler de votre projet"
      />
    </main>
  );
}


