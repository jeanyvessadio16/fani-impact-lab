import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/service";
import { ArrowRight, CheckCircle2, FileText, Target } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBanner } from "@/components/ui/cta-banner";

export const metadata: Metadata = {
  title: "Nos Expertises | Advisory, Écosystèmes, Academy & Research",
  description:
    "Découvrez les 4 pôles d'excellence de FANI IMPACT LAB : Conseil stratégique (Advisory), Structuration d'écosystèmes, Formation & Leadership (Academy) et Recherche & Plaidoyer (Research).",
  keywords: [
    "Nos expertises FANI IMPACT LAB",
    "Advisory conseil stratégique Sénégal",
    "Écosystèmes entrepreneuriat Afrique",
    "Academy formation leadership",
    "Research études diagnostiques",
    "Fatoumata Niang expertise",
  ],
  alternates: {
    canonical: "/nos-expertises",
  },
  openGraph: {
    title: "Nos Expertises | FANI IMPACT LAB - 4 Pôles d'Excellence",
    description:
      "Advisory, Écosystèmes, Academy et Research : nos expertises stratégiques pour dynamiser les organisations et les territoires.",
    url: "https://fanimpactlab.vercel.app/nos-expertises",
    images: [
      {
        url: "/logo/logo-fil.png",
        width: 1200,
        height: 630,
        alt: "Nos Expertises FANI IMPACT LAB",
      },
    ],
  },
};

export default function NosExpertisesPage() {
  return (
    <main id="main-content" className="relative flex-1 bg-background">
      {/* HERO SECTION */}
      <PageHero
        imageSrc="/images/bg-fil.jpg"
        imageClassName="opacity-40"
        badge="4 Pôles d'Excellence"
        title={
          <>
            Nos <span className="text-brand-gold">Expertises</span>
          </>
        }
        description="De la clarification stratégique à la recherche appliquée en passant par l'animation écosystémique et la formation, découvrez comment nous accompagnons votre réussite."
      />

      {/* BARRE D'ANCRES RAPIDES */}
      <nav
        aria-label="Accès rapide aux pôles d'expertise"
        className="sticky top-[60px] sm:top-[64px] z-30 bg-background/95 backdrop-blur-xs border-b border-border"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-3 flex items-center gap-2 overflow-x-auto">
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.slug}`}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface hover:bg-brand-navy hover:text-white hover:border-brand-navy text-stone-800 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className="font-mono text-xs opacity-75">0{service.id}</span>
              <span>{service.title}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* DÉTAIL DES 4 PÔLES */}
      <section className="relative py-20 bg-background">
        <div className="relative z-10 w-full px-6 md:px-12 max-w-7xl mx-auto flex flex-col gap-20">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.id}
                id={service.slug}
                className={`scroll-mt-36 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start p-8 sm:p-12 rounded-3xl border border-border ${
                  isEven ? "bg-surface/80" : "bg-background"
                } shadow-sm`}
              >
                {/* En-tête du Pôle */}
                <div className="lg:col-span-5 flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center justify-center size-14 rounded-2xl bg-brand-navy text-brand-gold border border-blue-900 shadow-md">
                      <Icon className="size-7" />
                    </div>
                    <span className="text-sm font-mono text-muted-foreground font-bold uppercase tracking-widest">
                      0{service.id} — Pôle
                    </span>
                  </div>

                  <div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
                      {service.title}
                    </h2>
                    <p className="text-sm font-bold text-brand-gold-text uppercase tracking-wider mt-1">
                      {service.tagline}
                    </p>
                    <div className="h-0.5 w-16 bg-amber-500 rounded-full mt-3" />
                  </div>

                  <p className="text-base text-stone-700 leading-relaxed font-normal">
                    {service.description}
                  </p>

                  {service.deliverables && (
                    <div className="flex flex-col gap-2 mt-2 p-4 rounded-xl bg-background border border-border shadow-2xs">
                      <p className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <FileText className="size-4 text-brand-blue" />
                        <span>Livrables Clés & Productions</span>
                      </p>
                      <ul className="flex flex-col gap-1.5 mt-1">
                        {service.deliverables.map((item, i) => (
                          <li key={i} className="text-xs text-stone-800 font-medium flex items-center gap-2">
                            <span className="size-1.5 rounded-full bg-amber-500 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-2">
                    <Link
                      href={`/contact?type=${encodeURIComponent(service.slug)}`}
                      className={buttonVariants({
                        variant: "primary",
                        size: "md",
                        className: "hover:scale-[1.02]",
                      })}
                    >
                      <span>Solliciter le pôle {service.title}</span>
                      <ArrowRight className="size-4 text-brand-gold" />
                    </Link>
                  </div>
                </div>

                {/* Prestations et Domaines d'intervention */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <h3 className="text-lg font-extrabold text-foreground tracking-tight flex items-center gap-2">
                    <Target className="size-5 text-brand-blue" />
                    <span>Domaines d&apos;Intervention & Prestations</span>
                  </h3>

                  <div className="flex flex-col gap-4">
                    {service.list.map((item) => (
                      <div
                        key={item.id}
                        className="p-5 rounded-2xl bg-background border border-border shadow-2xs flex flex-col gap-1.5"
                      >
                        <h4 className="text-base font-bold text-stone-900 flex items-center gap-2">
                          <CheckCircle2 className="size-4.5 text-brand-blue shrink-0" />
                          <span>{item.name}</span>
                        </h4>
                        {item.description && (
                          <p className="text-xs text-muted-foreground leading-relaxed font-normal pl-6">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {service.domains.map((dom, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-brand-blue-soft border border-blue-200 text-blue-950 text-xs font-bold"
                      >
                        {dom}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner
        title="Besoin d'un accompagnement sur-mesure ?"
        description="Chaque organisation a des défis uniques. Rencontrons-nous pour définir l'intervention la plus pertinente."
        ctaLabel="Prendre contact"
      />
    </main>
  );
}
