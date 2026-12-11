import React from "react";
import { OUR_METHOD, type MethodData } from "@/data/about";
import { Section, SectionHeader } from "@/components/ui/section";
import { StaggerContainer, StaggerItem } from "@/components/ui/animated";

interface MethodSectionProps {
  data?: MethodData;
  className?: string;
}

export default function MethodSection({
  data = OUR_METHOD,
  className = "",
}: MethodSectionProps) {
  return (
    <Section
      id="notre-methode"
      tone="navy"
      spacing="compact"
      className={className}
      containerClassName="flex flex-col gap-12"
    >
      <SectionHeader
        badge={data.badge}
        title={
          <>
            La Méthode <span className="text-brand-gold">Le FIL</span>
          </>
        }
        subtitle={data.caption}
        align="center"
        tone="dark"
      />

      <StaggerContainer staggerChildren={0.15} className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {data.steps.map((step, idx) => {
          const letterStyles = [
            "bg-brand-navy border-brand-navy-border text-white",
            "bg-brand-gold/20 border-brand-gold/45 text-brand-gold",
            "bg-brand-green-light/20 border-brand-green-light/45 text-brand-green-light",
          ];
          return (
            <StaggerItem key={step.id}>
              <div className="relative flex flex-col h-full p-7 rounded-2xl bg-brand-navy-surface border border-brand-navy-border hover:border-brand-gold/50 shadow-lg transition-colors duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className={`size-16 rounded-2xl border flex items-center justify-center font-extrabold text-3xl shadow-inner ${letterStyles[idx] ?? letterStyles[1]}`}>
                    {step.letter}
                  </div>
                  <span className="text-xs font-mono text-stone-300 font-bold uppercase tracking-widest">
                    Étape 0{idx + 1}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white tracking-tight mb-1">
                  {step.title}
                </h3>
                <p className="text-xs font-semibold text-brand-gold uppercase tracking-wider mb-4">
                  {step.subtitle}
                </p>
                <div className="h-0.5 w-10 bg-gradient-to-r from-brand-gold to-brand-green-light mb-4" />

                <p className="text-stone-300 text-sm leading-relaxed font-normal flex-1">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </Section>
  );
}


