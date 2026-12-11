import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold w-fit",
  {
    variants: {
      variant: {
        light: "bg-brand-blue-soft border-[#c7dbf4] text-brand-blue tracking-widest uppercase",
        dark: "bg-brand-gold/15 border-brand-gold/35 text-brand-gold tracking-widest uppercase",
        hero: "bg-brand-navy-surface/80 border-brand-navy-border text-brand-gold tracking-wide backdrop-blur-md",
        success: "bg-brand-green-soft border-[#b6ead6] text-brand-green",
      },
    },
    defaultVariants: {
      variant: "light",
    },
  }
);

function Badge({
  className,
  variant = "light",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof badgeVariants>) {
  return (
    <div
      data-slot="badge"
      className={cn(badgeVariants({ variant, className }))}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
