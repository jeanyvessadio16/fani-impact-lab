import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-xl border border-transparent font-semibold whitespace-nowrap transition-all cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-navy text-white shadow-xs hover:bg-brand-navy-surface focus-visible:ring-ring focus-visible:ring-offset-background",
        accent:
          "bg-brand-gold text-brand-navy font-bold shadow-md hover:bg-brand-gold-hover focus-visible:ring-brand-gold-hover focus-visible:ring-offset-brand-navy",
        outline:
          "border-border bg-surface text-foreground hover:bg-stone-100 focus-visible:ring-ring focus-visible:ring-offset-background",
        "outline-dark":
          "border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 focus-visible:ring-white focus-visible:ring-offset-brand-navy",
      },
      size: {
        sm: "h-10 px-4 text-sm gap-2",
        md: "h-11 min-h-[44px] px-6 text-sm gap-2",
        lg: "h-12 min-h-[48px] px-8 text-base gap-2.5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
