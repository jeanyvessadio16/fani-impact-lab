import * as React from "react";
import { cn } from "@/lib/utils";

export interface MetricItem {
  value: string;
  label: string;
  detail?: string;
}

interface MetricsBarProps {
  items: MetricItem[];
  className?: string;
}

export function MetricsBar({ items, className }: MetricsBarProps) {
  return (
    <section
      aria-label="Chiffres clés et engagements"
      className={cn(
        "relative z-20 bg-background border-b border-border",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="bg-background py-7 sm:py-8 px-2 sm:px-6 lg:first:pl-0 lg:last:pr-0 flex flex-col gap-1"
            >
              <dt className="text-xs font-mono font-bold uppercase tracking-wider text-brand-gold-text">
                {item.label}
              </dt>
              <dd className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy tabular-nums">
                {item.value}
              </dd>
              {item.detail && (
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-0.5">
                  {item.detail}
                </p>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
