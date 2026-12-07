import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales | FANI IMPACT LAB",
  description: "Mentions légales officielles du site de FANI IMPACT LAB (FIL).",
  robots: {
    index: false,
    follow: true,
  },
};

export default function MentionsLegalesPage() {
  return (
    <main id="main-content" className="relative flex-1 bg-background pt-32 pb-24 px-6 md:px-12 max-w-4xl mx-auto text-foreground">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mb-8">
        Mentions Légales
      </h1>

      <div className="flex flex-col gap-8 text-sm leading-relaxed text-stone-800">
        <section className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-stone-950">1. Éditeur du site</h2>
          <p>
            Le présent site web est édité par la structure <strong>FANI IMPACT LAB (FIL)</strong>.
          </p>
          <p>
            <strong>Siège social :</strong> Santhiaba, Ziguinchor — Casamance, Sénégal.<br />
            <strong>Téléphone / WhatsApp :</strong>{" "}
            <a
              href="tel:+221786032020"
              className="text-blue-900 font-semibold underline underline-offset-2 hover:text-blue-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded"
            >
              +221 78 603 20 20
            </a>
            <br />
            <strong>Email de contact :</strong>{" "}
            <a
              href="mailto:info@acceent.org"
              className="text-blue-900 font-semibold underline underline-offset-2 hover:text-blue-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded"
            >
              info@acceent.org
            </a>
            <br />
            <strong>Fondatrice & Directrice Générale :</strong> Fatoumata Niang
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-stone-950">2. Hébergement du site</h2>
          <p>
            Le site web est hébergé sur la plateforme cloud de <strong>Vercel Inc.</strong><br />
            Adresse : 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.<br />
            Site web : <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-blue-900 underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded">https://vercel.com</a>
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-stone-950">3. Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des éléments figurant sur le site FANI IMPACT LAB (textes, logos, graphismes, iconographie, concepts, méthodologies comme &laquo; Le FIL &raquo;) est protégé par les dispositions du Code de la propriété intellectuelle et les traités internationaux relatifs au droit d&apos;auteur.
          </p>
          <p>
            Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des éléments du site est strictement interdite sans l&apos;autorisation écrite préalable de FANI IMPACT LAB.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-stone-950">4. Limites de responsabilité</h2>
          <p>
            FANI IMPACT LAB s&apos;efforce de fournir sur son site des informations aussi précises que possible. Toutefois, les informations fournies le sont à titre indicatif et ne sauraient engager la responsabilité de l&apos;éditeur en cas d&apos;erreur ou d&apos;omission.
          </p>
        </section>
      </div>
    </main>
  );
}
