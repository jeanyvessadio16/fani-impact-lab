import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, FOOTER_SERVICES_LINKS, FOOTER_LEGAL_LINKS, COMPANY_CONTACT, SOCIAL_LINKS } from "@/data/navigation";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-brand-navy text-stone-200 border-t border-brand-navy-border">
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Column 1 : Brand */}
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-3 group w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy rounded-xl"
            >
              <div className="relative overflow-hidden rounded-xl px-3 py-1.5 bg-background border border-brand-navy-border group-hover:border-brand-gold/60 transition-colors">
                <Image
                  src="/logo/Logo-FANI-Impact-Lab.png"
                  alt="Logo FANI IMPACT LAB"
                  width={1536}
                  height={1024}
                  sizes="150px"
                  className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>

            <div className="flex flex-col gap-2 pt-1">
              <span className="text-xs font-bold uppercase tracking-widest text-stone-400">
                Réseaux
              </span>
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {SOCIAL_LINKS.map(({ id, name, href }) => (
                  <li key={id}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-stone-300 hover:text-brand-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy rounded"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 2 : Navigation */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold tracking-widest uppercase text-stone-300">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map(({ id, label, href }) => (
                <li key={id}>
                  <Link
                    href={href}
                    className="text-sm text-stone-300 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy rounded"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 : Nos Pôles d'Expertise */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold tracking-widest uppercase text-stone-300">
              Nos Pôles
            </h3>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_SERVICES_LINKS.map(({ id, label, href }) => (
                <li key={id}>
                  <Link
                    href={href}
                    className="text-sm text-stone-300 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy rounded"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 : Ancrage & Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold tracking-widest uppercase text-stone-300">
              Contact & Ancrage
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-stone-300">
              <li>
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  className="hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy rounded"
                >
                  {COMPANY_CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY_CONTACT.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy rounded"
                >
                  {COMPANY_CONTACT.phone}
                </a>
              </li>
              <li className="leading-relaxed">
                Santhiaba, Ziguinchor — Casamance, Sénégal
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-brand-navy-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-300">
          <p>© {year} FANI IMPACT LAB (FIL). Tous droits réservés. Ziguinchor, Sénégal.</p>
          <div className="flex items-center gap-5">
            {FOOTER_LEGAL_LINKS.map((legalLink) => (
              <Link
                key={legalLink.id}
                href={legalLink.href}
                className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy rounded"
              >
                {legalLink.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}


