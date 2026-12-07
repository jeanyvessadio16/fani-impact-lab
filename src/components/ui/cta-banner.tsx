import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/animated";

interface CtaBannerProps {
  badge?: string;
  title: React.ReactNode;
  description: string;
  ctaLabel: string;
  ctaHref?: string;
}

export function CtaBanner({
  badge,
  title,
  description,
  ctaLabel,
  ctaHref = "/contact",
}: CtaBannerProps) {
  return (
    <Section tone="navy" spacing="compact" className="border-y-0">
      <FadeIn
        direction="up"
        className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6"
      >
        {badge && <Badge variant="hero">{badge}</Badge>}

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight max-w-2xl">
          {title}
        </h2>

        <p className="text-base sm:text-lg text-stone-200 font-medium leading-relaxed max-w-xl">
          {description}
        </p>

        <Link
          href={ctaHref}
          className={buttonVariants({
            variant: "accent",
            size: "lg",
            className: "hover:scale-[1.02]",
          })}
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="size-5" />
        </Link>
      </FadeIn>
    </Section>
  );
}
