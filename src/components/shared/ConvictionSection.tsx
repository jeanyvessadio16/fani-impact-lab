import { OUR_CONVICTION, type ConvictionData } from "@/data/about";
import { Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { FadeIn, ScaleIn, StaggerContainer, StaggerItem } from "@/components/ui/animated";

interface ConvictionSectionProps {
  data?: ConvictionData;
  className?: string;
}

export default function ConvictionSection({
  data = OUR_CONVICTION,
  className = "",
}: ConvictionSectionProps) {
  return (
    <Section
      id="conviction"
      tone="surface"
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
      />

      {/* Bloc Conviction vs Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ScaleIn delay={0.1}>
          <div className="flex flex-col gap-4 p-8 rounded-2xl bg-background border border-border shadow-xs hover:border-stone-300 transition-colors h-full">
            <Badge variant="light" className="tracking-normal">
              Notre Conviction
            </Badge>
            <blockquote className="text-base sm:text-lg text-stone-900 font-semibold leading-relaxed italic pt-1">
              &ldquo;{data.description}&rdquo;
            </blockquote>
          </div>
        </ScaleIn>

        {data.vision && (
          <ScaleIn delay={0.2}>
            <div className="flex flex-col gap-4 p-8 rounded-2xl bg-background border border-border shadow-xs hover:border-stone-300 transition-colors h-full">
              <Badge variant="light" className="tracking-normal">
                Notre Vision
              </Badge>
              <p className="text-base sm:text-lg text-stone-900 font-semibold leading-relaxed pt-1">
                {data.vision}
              </p>
            </div>
          </ScaleIn>
        )}
      </div>

      {/* Piliers d'action */}
      <div className="flex flex-col gap-6 pt-4">
        <FadeIn direction="up" className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-blue inline-block" />
          <h3 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
            Nos 4 piliers d&apos;action
          </h3>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.pillars.map((pillar) => (
            <StaggerItem key={pillar.id}>
              <div className="relative flex flex-col justify-between gap-5 p-7 rounded-2xl border border-border bg-background shadow-xs transition-colors duration-200 hover:border-stone-300 h-full">
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-mono text-brand-gold-text font-bold tabular-nums select-none">
                    0{pillar.id}
                  </span>

                  <div className="flex flex-col gap-2">
                    <h4 className="text-base font-extrabold text-foreground tracking-tight leading-snug">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-stone-700 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                <div className="h-0.5 w-8 rounded-full bg-gradient-to-r from-brand-gold to-brand-green-light" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </Section>
  );
}

