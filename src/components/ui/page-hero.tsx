import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface PageHeroProps {
  imageSrc: string;
  badge?: React.ReactNode;
  title: React.ReactNode;
  description: string;
  highlights?: string[];
  aside?: React.ReactNode;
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
  highlights,
  aside,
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
        className={cn("object-cover object-center opacity-40", imageClassName)}
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 z-0 bg-gradient-to-r from-brand-navy/96 via-brand-navy/88 to-brand-navy/75",
          overlayClassName
        )}
      />

      <div
        className={cn(
          "relative z-10 w-full px-6 md:px-12 max-w-7xl mx-auto",
          isHome
            ? "pt-28 pb-20 md:pt-36 md:pb-24"
            : "pt-28 pb-16 md:pt-36 md:pb-20",
          contentClassName
        )}
      >
        <div
          className={cn(
            aside
              ? "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              : "flex flex-col items-start text-left"
          )}
        >
          {/* Colonne principale alignée à gauche */}
          <div
            className={cn(
              "flex flex-col items-start text-left",
              isHome ? "gap-6" : "gap-5",
              aside ? "lg:col-span-7" : "max-w-4xl"
            )}
          >
            {badge && (
              <Badge variant="hero" className="px-4 py-2 text-xs sm:text-sm">
                {badge}
              </Badge>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl">
              {title}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-stone-200 font-medium leading-relaxed max-w-2xl">
              {description}
            </p>

            {children}

            {highlights && highlights.length > 0 && (
              <ul
                aria-label="Points clés de réassurance"
                className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm font-medium text-stone-200"
              >
                {highlights.map((item, idx) => (
                  <li key={idx} className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-brand-green-light shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Colonne secondaire optionnelle (Hero split) */}
          {aside && <div className="lg:col-span-5 w-full">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
