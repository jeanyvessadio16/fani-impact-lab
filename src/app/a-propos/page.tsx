import ConvictionSection from "@/components/shared/ConvictionSection";
import MethodSection from "@/components/shared/MethodSection";
import FounderSection from "@/components/shared/FounderSection";
import TargetAudienceSection from "@/components/shared/TargetAudienceSection";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBanner } from "@/components/ui/cta-banner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos | Vision, Agilité & Fondatrice Fatoumata Niang",
  description:
    "Découvrez l'histoire, la vision, la méthode 'Le FIL' et la fondatrice de FANI IMPACT LAB, Fatoumata Niang. Un cabinet dédié à l'entrepreneuriat et au développement des écosystèmes au Sénégal et en Afrique.",
  keywords: [
    "À propos FANI IMPACT LAB",
    "Fatoumata Niang fondatrice",
    "Vision entrepreneuriat Afrique",
    "Méthode Le FIL",
    "Fédérer Innover Libérer l'impact",
    "Écosystèmes entrepreneuriaux Sénégal",
    "Startup Act Sénégal contributeur",
    "Conseil stratégique Casamance Ziguinchor",
  ],
  alternates: {
    canonical: "/a-propos",
  },
  openGraph: {
    title: "À propos de FANI IMPACT LAB | Vision & Fondatrice Fatoumata Niang",
    description:
      "Cabinet de conseil stratégique engagé dans le développement des écosystèmes et l'accompagnement d'impact au Sénégal et en Afrique.",
    url: "https://fanimpactlab.vercel.app/a-propos",
    images: [
      {
        url: "/images/directrice-acceent.jpeg",
        width: 694,
        height: 1008,
        alt: "Fatoumata Niang - Fondatrice FANI IMPACT LAB",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "À propos de FANI IMPACT LAB | Vision & Fondatrice Fatoumata Niang",
    description:
      "Cabinet de conseil stratégique engagé dans le développement des écosystèmes et l'accompagnement d'impact au Sénégal et en Afrique.",
    images: ["/images/directrice-acceent.jpeg"],
  },
};

export default function APropos() {
  return (
    <main id="main-content" className="relative flex-1 bg-background">
      {/* HERO SECTION */}
      <PageHero
        imageSrc="/images/about-hero.png"
        badge="Qui sommes-nous ?"
        title={
          <>
            Un cabinet de <span className="text-brand-gold">conseil stratégique</span> au service de l&apos;Afrique
          </>
        }
        description="FANI IMPACT LAB est une structure portée par une ambition claire : structurer les écosystèmes et accompagner la transformation des organisations en Afrique avec rigueur et proximité."
      />

      <ConvictionSection />
      <MethodSection />
      <TargetAudienceSection />
      <FounderSection />

      <CtaBanner
        badge="Rejoignez l'Aventure"
        title={
          <>
            Construisons ensemble vos projets à <span className="text-brand-gold">fort impact</span>
          </>
        }
        description="Discutons de vos enjeux et modélisons la meilleure feuille de route stratégique pour vos équipes."
        ctaLabel="Engager le dialogue"
      />
    </main>
  );
}