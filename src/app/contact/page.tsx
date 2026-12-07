import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/shared/ContactForm";
import { COMPANY_CONTACT } from "@/data/navigation";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PageHero } from "@/components/ui/page-hero";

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
                url: "/logo/logo-fil.png",
                width: 1200,
                height: 630,
                alt: "FANI IMPACT LAB Contact",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Nous contacter | FANI IMPACT LAB",
        description:
            "Une question, une idée ou un projet à fort impact ? Contactez l'équipe de FANI IMPACT LAB.",
        images: ["/logo/logo-fil.png"],
    },
};

export default function ContactPage() {
    return (
        <main id="main-content" className="relative flex-1 bg-surface min-h-screen-safe">
            {/* HERO SECTION CONTACT */}
            <PageHero
                imageSrc="/images/contact-hero.png"
                imageClassName="object-bottom opacity-40"
                overlayClassName="bg-gradient-to-r from-brand-navy/95 via-brand-navy/90 to-brand-navy/75"
                contentClassName="pb-20 md:pb-24"
                badge="Prendre contact"
                title={
                    <>
                        Discutons de votre <span className="text-brand-gold">projet</span>
                    </>
                }
                description="Une question, une idée ou un projet à fort impact ? Notre équipe est à votre écoute pour vous accompagner."
            />

            {/* CONTACTS DIRECTS & FORMULAIRE */}
            <section className="relative z-20 -mt-10 pb-20 px-4 sm:px-6 md:px-12 max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <aside className="lg:col-span-5 flex flex-col gap-5" aria-label="Coordonnées directes">
                        <Card className="shadow-xl p-6 sm:p-8 flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <Badge variant="success" className="px-3 py-1">
                                    <Clock className="size-3.5 text-success" />
                                    <span>Réponse sous 24 à 48h ouvrées</span>
                                </Badge>
                                <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy tracking-tight mt-1">
                                    Contacts directs
                                </h2>
                                <p className="text-sm text-stone-700 leading-relaxed">
                                    Privilégiez un échange immédiat sur WhatsApp ou par téléphone pour cadrer rapidement votre besoin.
                                </p>
                            </div>

                            <a
                                href="https://wa.me/221786032020"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-success hover:bg-emerald-900 text-white text-sm font-bold shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success focus-visible:ring-offset-2"
                            >
                                <SocialIcon name="whatsapp" className="size-5" />
                                <span>Écrire sur WhatsApp</span>
                                <ArrowUpRight className="size-4" />
                            </a>

                            <ul className="flex flex-col gap-4 pt-3 border-t border-stone-100">
                                <li>
                                    <a
                                        href={`tel:${COMPANY_CONTACT.phone.replace(/\s+/g, "")}`}
                                        className="group flex items-start gap-3 text-sm text-stone-800 hover:text-brand-blue transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    >
                                        <span className="inline-flex items-center justify-center size-10 rounded-xl bg-brand-blue-soft border border-blue-200 text-brand-blue shrink-0 group-hover:bg-brand-navy group-hover:text-brand-gold transition-colors">
                                            <Phone className="size-4" />
                                        </span>
                                        <span className="flex flex-col">
                                            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                                Téléphone
                                            </span>
                                            <span className="font-semibold text-foreground">{COMPANY_CONTACT.phone}</span>
                                        </span>
                                    </a>
                                </li>

                                <li>
                                    <a
                                        href={`mailto:${COMPANY_CONTACT.email}`}
                                        className="group flex items-start gap-3 text-sm text-stone-800 hover:text-brand-blue transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    >
                                        <span className="inline-flex items-center justify-center size-10 rounded-xl bg-brand-blue-soft border border-blue-200 text-brand-blue shrink-0 group-hover:bg-brand-navy group-hover:text-brand-gold transition-colors">
                                            <Mail className="size-4" />
                                        </span>
                                        <span className="flex flex-col">
                                            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                                Email professionnel
                                            </span>
                                            <span className="font-semibold text-foreground break-all">{COMPANY_CONTACT.email}</span>
                                        </span>
                                    </a>
                                </li>

                                <li className="flex items-start gap-3 text-sm text-stone-800">
                                    <span className="inline-flex items-center justify-center size-10 rounded-xl bg-brand-blue-soft border border-blue-200 text-brand-blue shrink-0">
                                        <MapPin className="size-4" />
                                    </span>
                                    <span className="flex flex-col">
                                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            Siège & Bureau Régional
                                        </span>
                                        <span className="font-semibold text-foreground">
                                            Santhiaba, Ziguinchor — Casamance, Sénégal
                                        </span>
                                    </span>
                                </li>
                            </ul>
                        </Card>
                    </aside>

                    <div className="lg:col-span-7 w-full">
                        <Suspense
                            fallback={
                                <div className="h-[540px] w-full rounded-2xl bg-background border border-border shadow-xl animate-pulse" />
                            }
                        >
                            <ContactForm />
                        </Suspense>
                    </div>
                </div>
            </section>
        </main>
    );
}