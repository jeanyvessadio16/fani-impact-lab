import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Globe, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/service";
import WhyChooseUsSection from "@/components/shared/WhyChooseUsSection";
import ImpactAmbitionSection from "@/components/shared/ImpactAmbitionSection";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/ui/page-hero";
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
        url: "/logo/logo-fil.png",
        width: 1200,
        height: 630,
        alt: "FANI IMPACT LAB - Conseil Stratégique & Innovation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FANI IMPACT LAB | Transformer les idées en impact.",
    description:
      "Nous accompagnons les entrepreneurs, organisations et acteurs des écosystèmes dans la conception de stratégies et la création d'un impact durable en Afrique.",
    images: ["/logo/logo-fil.png"],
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
      >
        <div className="flex flex-wrap items-center gap-4 pt-3 w-full sm:w-auto">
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

      {/* 2. NOTRE VISION */}
      <Section tone="surface" containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <FadeIn direction="right" className="lg:col-span-7 flex flex-col gap-5">
          <Badge variant="light">Notre Vision</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
            Construire des écosystèmes capables de{" "}
            <span className="text-brand-blue">transformer durablement</span> les territoires.
          </h2>
          <p className="text-base sm:text-lg text-stone-700 font-medium leading-relaxed">
            Chez FANI IMPACT LAB, nous croyons que les grands défis ne peuvent pas être résolus isolément. La collaboration entre entrepreneurs, institutions, investisseurs, collectivités, chercheurs et partenaires constitue l&apos;unique levier pour démultiplier l&apos;impact.
          </p>
          <div>
            <Link
              href="/a-propos"
              className={buttonVariants({
                variant: "primary",
                size: "md",
                className: "hover:scale-[1.02]",
              })}
            >
              <span>Découvrir FIL</span>
              <ArrowRight className="size-4 text-brand-gold" />
            </Link>
          </div>
        </FadeIn>

        <FadeIn direction="left" delay={0.2} className="lg:col-span-5">
          <div className="p-8 rounded-3xl bg-brand-navy text-white shadow-xl border border-brand-navy-border flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-amber-500/20 text-brand-gold border border-amber-400/30 flex items-center justify-center font-bold">
                <Globe className="size-5" />
              </div>
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
                  Ancrage & Vision
                </p>
                <p className="text-sm font-extrabold text-white">
                  Afrique & Réalités Territoriales
                </p>
              </div>
            </div>
            <blockquote className="text-stone-200 text-sm sm:text-base italic leading-relaxed border-l-2 border-brand-gold pl-4">
              &ldquo;Créer des ponts entre les idées innovantes et les capacités d&apos;exécution sur le terrain pour bâtir des écosystèmes autonomes et résilients.&rdquo;
            </blockquote>
          </div>
        </FadeIn>
      </Section>

      {/* 3. NOS EXPERTISES (4 PÔLES) */}
      <Section id="nos-expertises" tone="white" className="border-b-0" containerClassName="flex flex-col gap-14">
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
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={service.id}>
                <Card className="group relative transition-all duration-300 hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 focus-within:ring-2 focus-within:ring-ring h-full justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-3">
                      <div className="inline-flex items-center justify-center size-12 rounded-xl bg-brand-blue-soft border border-blue-200 text-brand-blue transition-colors group-hover:bg-brand-navy group-hover:text-brand-gold">
                        <Icon className="size-6" />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground font-bold tabular-nums">
                        0{service.id}
                      </span>
                    </div>

                    <CardTitle>{service.title}</CardTitle>
                    <div className="h-0.5 w-8 rounded-full bg-amber-500 transition-all duration-300 group-hover:w-14 mt-1" />
                  </CardHeader>

                  <CardContent className="flex-1 pt-1">
                    <p className="text-xs text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="flex flex-col gap-2">
                      {service.domains.slice(0, 4).map((domain, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs font-semibold text-stone-800">
                          <CheckCircle2 className="size-3.5 text-brand-blue shrink-0" />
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
            );
          })}
        </StaggerContainer>
      </Section>

      {/* 4. POURQUOI CHOISIR FANI IMPACT LAB */}
      <WhyChooseUsSection />

      {/* 5. NOTRE AMBITION D'IMPACT */}
      <ImpactAmbitionSection />

      {/* 6. ANCRAGE TERRITORIAL & LOCALISATION */}
      <Section id="ancrage-territorial" tone="white" containerClassName="flex flex-col gap-12">
        <SectionHeader
          badge={
            <>
              <MapPin className="size-3.5 text-brand-gold-text" />
              <span>Ancrage Local & Rayonnement Africain</span>
            </>
          }
          title={
            <>
              Où nous <span className="text-brand-blue">trouver</span>
            </>
          }
          subtitle="Basé à Ziguinchor (Casamance, Sénégal), FANI IMPACT LAB opère au cœur des réalités territoriales de l'Afrique de l'Ouest."
        />

        <Card className="flex flex-col md:flex-row bg-surface/60 rounded-3xl shadow-sm p-8 gap-8 items-center">
          <div className="flex-1 flex flex-col gap-4">
            <div className="inline-flex items-center justify-center size-12 rounded-xl bg-brand-navy text-brand-gold">
              <MapPin className="size-6" />
            </div>
            <h3 className="text-2xl font-extrabold text-foreground tracking-tight">
              Siège & Bureau Régional
            </h3>
            <p className="text-stone-700 text-sm leading-relaxed">
              Santhiaba, Ziguinchor — Région de la Casamance, Sénégal.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-3 py-1 rounded-full bg-blue-100 text-brand-blue font-bold text-xs">
                Ziguinchor
              </span>
              <span className="px-3 py-1 rounded-full bg-blue-100 text-brand-blue font-bold text-xs">
                Casamance
              </span>
              <span className="px-3 py-1 rounded-full bg-blue-100 text-brand-blue font-bold text-xs">
                Sénégal
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-bold text-xs">
                Afrique de l&apos;Ouest
              </span>
            </div>
          </div>

          <div className="w-full md:w-auto">
            <Link
              href="/contact"
              className={buttonVariants({
                variant: "primary",
                size: "md",
                className: "shadow-md hover:scale-[1.02]",
              })}
            >
              <span>Entrer en contact</span>
              <ArrowRight className="size-4 text-brand-gold" />
            </Link>
          </div>
        </Card>
      </Section>

      {/* 7. CTA FINAL */}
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


