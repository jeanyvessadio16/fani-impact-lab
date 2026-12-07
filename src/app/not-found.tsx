import Link from "next/link";
import Image from "next/image";
import { Home, Mail } from "lucide-react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "404 - Page non trouvée | FANI IMPACT LAB",
  description: "La page que vous recherchez n'existe pas ou a été déplacée.",
};

export default function NotFound() {
  return (
    <main id="main-content" className="relative min-h-hero-home flex items-center justify-center overflow-hidden bg-brand-navy text-white border-b border-brand-navy-border">
      <Image
        src="/images/bg-fil.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-40"
      />
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-brand-navy/85" />

      <div className="relative z-10 w-full px-6 md:px-12 py-24 max-w-4xl mx-auto text-center flex flex-col items-center gap-7">
        <Badge variant="hero" className="px-4 py-2 text-xs sm:text-sm">
          Erreur 404
        </Badge>

        <div className="flex flex-col items-center gap-2">
          <span className="text-7xl sm:text-9xl font-extrabold text-brand-gold tracking-tighter leading-none select-none">
            404
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight max-w-2xl">
            Page <span className="text-brand-gold">introuvable</span>
          </h1>
        </div>

        <p className="text-base sm:text-lg text-stone-200 font-medium leading-relaxed max-w-lg">
          La page que vous recherchez n&apos;existe pas, a été déplacée ou est temporairement indisponible.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4 w-full sm:w-auto">
          <Link
            href="/"
            className={buttonVariants({
              variant: "accent",
              size: "lg",
              className: "hover:scale-[1.02]",
            })}
          >
            <Home className="size-5" />
            <span>Retour à l&apos;accueil</span>
          </Link>

          <Link
            href="/contact"
            className={buttonVariants({
              variant: "outline-dark",
              size: "lg",
            })}
          >
            <Mail className="size-5" />
            <span>Nous contacter</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
