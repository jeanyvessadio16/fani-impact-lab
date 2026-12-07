import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TARGET_AUDIENCES } from "@/data/about";
import { Section, SectionHeader } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animated";

export default function TargetAudienceSection() {
  return (
    <Section
      id="pour-qui"
      tone="white"
      spacing="compact"
      containerClassName="flex flex-col gap-12"
    >
      <SectionHeader
        badge="Nos Partenaires & Bénéficiaires"
        title={
          <>
            Pour <span className="text-brand-blue">qui ?</span>
          </>
        }
        subtitle="FANI IMPACT LAB accompagne une diversité d'acteurs engagés dans la transformation durable des territoires et le développement économique en Afrique."
      />

      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {TARGET_AUDIENCES.map((item) => {
          const Icon = item.icon;
          return (
            <StaggerItem key={item.id}>
              <Link
                href={`/contact?type=${encodeURIComponent(item.needType ?? "Conseil stratégique")}`}
                className="group relative flex flex-col justify-between p-6 rounded-2xl border border-border bg-background shadow-2xs transition-all duration-200 hover:border-blue-400 hover:shadow-md hover:-translate-y-1 h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center justify-center size-11 rounded-xl bg-brand-blue-soft border border-blue-200 text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white shrink-0">
                      <Icon className="size-5" />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground font-bold tabular-nums">
                      0{item.id}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-foreground tracking-tight leading-snug group-hover:text-brand-blue transition-colors">
                    {item.name}
                  </h3>
                  <div className="h-0.5 w-8 rounded-full bg-amber-500 transition-all duration-300 group-hover:w-14" />
                  {item.description && (
                    <p className="text-sm text-stone-700 leading-relaxed font-normal mt-1">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-stone-700 group-hover:text-brand-blue transition-colors">
                  <span>Discuter de vos besoins</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <FadeIn direction="up" delay={0.2} className="text-center mt-4">
        <Link
          href="/contact"
          className={buttonVariants({
            variant: "primary",
            size: "md",
            className: "hover:scale-[1.02]",
          })}
        >
          <span>Vous vous reconnaissez ? Échangeons sur votre projet</span>
          <ArrowRight className="size-4 text-brand-gold" />
        </Link>
      </FadeIn>
    </Section>
  );
}
