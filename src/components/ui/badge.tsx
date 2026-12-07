import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold w-fit",
  {
    variants: {
      variant: {
        light: "bg-brand-blue-soft border-blue-200 text-blue-950 tracking-widest uppercase",
        dark: "bg-amber-500/15 border-amber-400/30 text-amber-300 tracking-widest uppercase",
        hero: "bg-blue-900/60 border-blue-700/60 text-amber-300 tracking-wide backdrop-blur-md",
        success: "bg-emerald-50 border-emerald-200 text-emerald-900",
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
