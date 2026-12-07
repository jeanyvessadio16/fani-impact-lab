import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface PageHeroProps {
  imageSrc: string;
  badge?: React.ReactNode;
  title: React.ReactNode;
  description: string;
  size?: "home" | "page";
  imageClassName?: string;
  overlayClassName?: string;
  contentClassName?: string;
  children?: React.ReactNode;
}

export function PageHero({
  imageSrc,
  badge,
  title,
  description,
  size = "page",
  imageClassName,
  overlayClassName,
  contentClassName,
  children,
}: PageHeroProps) {
  const isHome = size === "home";

  return (
    <section
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-brand-navy text-white border-b border-brand-navy-border",
        isHome ? "min-h-hero-home" : "min-h-hero-page"
      )}
    >
      <Image
        src={imageSrc}
        alt=""
        aria-hidden="true"
        fill
        preload
        sizes="100vw"
        className={cn("object-cover object-center opacity-45", imageClassName)}
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 z-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/85 to-brand-navy/70",
          overlayClassName
        )}
      />

      <div
        className={cn(
          "relative z-10 w-full px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-start text-left",
          isHome
            ? "pt-28 pb-20 md:pt-36 md:pb-24 gap-7"
            : "pt-28 pb-16 md:pt-36 md:pb-20 gap-5",
          contentClassName
        )}
      >
        {badge && (
          <Badge variant="hero" className="px-4 py-2 text-xs sm:text-sm">
            {badge}
          </Badge>
        )}

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] max-w-4xl">
          {title}
        </h1>

        <p className="text-lg sm:text-xl text-stone-200 font-medium leading-relaxed max-w-3xl">
          {description}
        </p>

        {children}
      </div>
    </section>
  );
}
