import React from "react";
import { WHY_CHOOSE_US, type WhyChooseUsData } from "@/data/about";
import { Section, SectionHeader } from "@/components/ui/section";
import { StaggerContainer, StaggerItem } from "@/components/ui/animated";

interface WhyChooseUsSectionProps {
  data?: WhyChooseUsData;
  className?: string;
}

export default function WhyChooseUsSection({
  data = WHY_CHOOSE_US,
  className = "",
}: WhyChooseUsSectionProps) {
  return (
    <Section
      id="pourquoi-fil"
      tone="surface"
      spacing="compact"
      className={className}
      containerClassName="flex flex-col gap-12"
    >
      <SectionHeader
        badge={data.badge}
        title={
          <>
            {data.title}{" "}
            <span className="text-brand-blue">{data.titleGradient}</span>
          </>
        }
        subtitle={data.subtitle}
      />

      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.items.map((item) => {
          const Icon = item.icon;
          return (
            <StaggerItem key={item.id}>
              <div className="flex flex-col p-6 rounded-2xl border border-border bg-background shadow-2xs transition-colors duration-200 hover:border-stone-300 h-full">
                <div className="inline-flex items-center justify-center size-12 rounded-xl bg-brand-blue-soft border border-blue-200 text-brand-blue mb-4 shrink-0">
                  <Icon className="size-6" />
                </div>

                <h3 className="text-lg font-extrabold text-foreground tracking-tight leading-snug mb-2">
                  {item.title}
                </h3>
                <div className="h-0.5 w-8 rounded-full bg-amber-500 mb-3" />

                <p className="text-sm text-stone-700 leading-relaxed font-normal flex-1">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </Section>
  );
}


