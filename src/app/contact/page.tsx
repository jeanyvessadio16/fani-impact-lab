import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/shared/ContactForm";
import { COMPANY_CONTACT } from "@/data/navigation";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "Nous contacter | FANI IMPACT LAB - Ziguinchor & Sénégal",
    description:
        "Contactez FANI IMPACT LAB pour vos projets d'entrepreneuriat, d'innovation, d'études stratégiques et de développement d'écosystèmes au Sénégal et en Afrique.",
    keywords: [
        "Contact FANI IMPACT LAB",
        "Conseil stratégique Ziguinchor",
        "Cabinet de conseil Sénégal contact",
        "Accompagnement projet Afrique",
        "Fatoumata Niang contact",
        "Santhiaba Ziguinchor",
    ],
    alternates: {
        canonical: "/contact",
    },
    openGraph: {
        title: "Nous contacter | FANI IMPACT LAB - Ziguinchor & Sénégal",
        description:
            "Une question, une idée ou un projet à fort impact ? Contactez l'équipe de FANI IMPACT LAB.",
        url: "/contact",
        images: [
            {
                url: "/logo/Logo-FANI-Impact-Lab.png",
                width: 1536,
                height: 1024,
                alt: "FANI IMPACT LAB Contact",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Nous contacter | FANI IMPACT LAB",
        description:
            "Une question, une idée ou un projet à fort impact ? Contactez l'équipe de FANI IMPACT LAB.",
        images: ["/logo/Logo-FANI-Impact-Lab.png"],
    },
};

export default function ContactPage() {
    return (
        <main
            id="main-content"
            className="relative flex-1 bg-surface min-h-screen-safe flex flex-col justify-center"
        >
            <section className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-24 sm:pt-28 pb-14 sm:pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* Colonne principale en premier (immédiatement dans le viewport) : Formulaire */}
                    <div className="lg:col-span-7 w-full">
                        <Suspense
                            fallback={
                                <div className="h-[560px] w-full rounded-3xl bg-background border border-border shadow-xl animate-pulse" />
                            }
                        >
                            <ContactForm />
                        </Suspense>
                    </div>

                    {/* Colonne secondaire : Contacts directs & réassurance */}
                    <aside
                        className="lg:col-span-5 w-full lg:sticky lg:top-24"
                        aria-label="Coordonnées directes"
                    >
                        <div className="rounded-3xl bg-brand-navy text-white border border-brand-navy-border shadow-xl p-6 sm:p-8 flex flex-col gap-6">
                            <div className="flex flex-col gap-2.5">
                                <Badge variant="dark" className="px-3 py-1">
                                    Réponse sous 24 à 48h ouvrées
                                </Badge>
                                <h2 className="text-2xl font-extrabold tracking-tight text-white mt-1">
                                    Contacts directs
                                </h2>
                                <p className="text-sm text-stone-300 leading-relaxed">
                                    Besoin d&apos;un échange rapide pour cadrer votre projet ? Contactez-nous directement sur WhatsApp ou par téléphone.
                                </p>
                            </div>

                            <a
                                href="https://wa.me/221786032020"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonVariants({
                                    variant: "accent",
                                    size: "lg",
                                    className: "w-full hover:scale-[1.01]",
                                })}
                            >
                                <SocialIcon name="whatsapp" className="size-5" />
                                <span>Écrire sur WhatsApp</span>
                            </a>

                            <dl className="flex flex-col divide-y divide-brand-navy-border pt-1">
                                <div className="py-3.5 first:pt-0 flex flex-col gap-0.5">
                                    <dt className="text-xs font-mono font-bold uppercase tracking-wider text-brand-green-light">
                                        Téléphone
                                    </dt>
                                    <dd>
                                        <a
                                            href={`tel:${COMPANY_CONTACT.phone.replace(/\s+/g, "")}`}
                                            className="text-sm font-semibold text-white hover:text-brand-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded"
                                        >
                                            {COMPANY_CONTACT.phone}
                                        </a>
                                    </dd>
                                </div>

                                <div className="py-3.5 flex flex-col gap-0.5">
                                    <dt className="text-xs font-mono font-bold uppercase tracking-wider text-brand-green-light">
                                        Email professionnel
                                    </dt>
                                    <dd>
                                        <a
                                            href={`mailto:${COMPANY_CONTACT.email}`}
                                            className="text-sm font-semibold text-white hover:text-brand-gold transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded"
                                        >
                                            {COMPANY_CONTACT.email}
                                        </a>
                                    </dd>
                                </div>

                                <div className="py-3.5 last:pb-0 flex flex-col gap-0.5">
                                    <dt className="text-xs font-mono font-bold uppercase tracking-wider text-brand-green-light">
                                        Siège & Bureau Régional
                                    </dt>
                                    <dd className="text-sm font-semibold text-white">
                                        Santhiaba, Ziguinchor — Casamance, Sénégal
                                    </dd>
                                </div>
                            </dl>

                            <ul className="pt-4 border-t border-brand-navy-border flex flex-col gap-2 text-xs text-stone-300">
                                <li className="flex items-center gap-2.5">
                                    <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-green-light shrink-0" />
                                    <span>Échange confidentiel et sans engagement</span>
                                </li>
                                <li className="flex items-center gap-2.5">
                                    <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-green-light shrink-0" />
                                    <span>Accompagnement sur-mesure (public, privé & bailleurs)</span>
                                </li>
                                <li className="flex items-center gap-2.5">
                                    <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-green-light shrink-0" />
                                    <span>Interventions au Sénégal et en Afrique de l&apos;Ouest</span>
                                </li>
                            </ul>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    );
}