import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/ui/animated";

interface SectionProps extends React.ComponentProps<"section"> {
  tone?: "white" | "surface" | "navy";
  spacing?: "default" | "compact";
  containerClassName?: string;
}

const sectionToneClasses: Record<NonNullable<SectionProps["tone"]>, string> = {
  white: "bg-background text-foreground border-b border-border",
  surface: "bg-surface text-foreground border-b border-border",
  navy: "bg-brand-navy text-white border-y border-brand-navy-border",
};

const sectionSpacingClasses: Record<NonNullable<SectionProps["spacing"]>, string> = {
  default: "py-24",
  compact: "py-20",
};

function Section({
  tone = "white",
  spacing = "default",
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "scroll-mt-24 relative overflow-hidden",
        sectionToneClasses[tone],
        sectionSpacingClasses[spacing],
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "relative z-10 w-full px-6 md:px-12 max-w-7xl mx-auto",
          containerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  badge?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

function SectionHeader({
  badge,
  title,
  subtitle,
  align = "left",
  tone = "light",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <FadeIn
      direction="up"
      className={cn(
        "flex flex-col gap-3.5 max-w-3xl",
        isCenter && "items-center text-center mx-auto",
        className
      )}
    >
      {badge && (
        <Badge variant={isDark ? "dark" : "light"}>{badge}</Badge>
      )}
      <h2
        className={cn(
          "text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight",
          isDark ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base sm:text-lg font-medium leading-relaxed",
            isDark ? "text-stone-300" : "text-stone-700",
            isCenter && "max-w-2xl"
          )}
        >
          {subtitle}
        </p>
      )}
    </FadeIn>
  );
}

export { Section, SectionHeader };
