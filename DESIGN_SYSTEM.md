# Design System — FANI IMPACT LAB

Système minimaliste, lisible et sans éléments superflus. Toute l'interface repose sur une seule source de vérité : [`src/app/globals.css`](src/app/globals.css) et les primitives de [`src/components/ui/`](src/components/ui/).

---

## 1. Tokens de couleurs (`src/app/globals.css`)

### Surfaces & Texte (fond clair)
| Token Tailwind | Valeur | Rôle |
|---|---|---|
| `bg-background` | `#ffffff` | Fond principal des pages et cartes |
| `bg-surface` | `#f8fafc` | Alternance de sections et fonds secondaires |
| `text-foreground` | `#091526` | Titres et textes principaux |
| `text-muted-foreground` | `#526071` | Métadonnées, numéros d'étapes, placeholders (AA ≥ 5.5:1) |
| `border-border` / `border-input` | `#e2e8f0` / `#cbd5e1` | Bordures de cartes et champs de formulaire |
| `ring-ring` | `#002860` | Anneau de focus clavier sur fond clair |

### Identité de marque (Logo : Bleu Marine · Orange · Vert Émeraude)
| Token Tailwind | Valeur | Rôle & Contraste WCAG 2.2 |
|---|---|---|
| `bg-brand-navy` | `#001a40` | Heroes, sections sombres, Footer, bouton `primary` (**17.19:1 AAA** avec blanc) |
| `bg-brand-navy-surface` | `#002a66` | Cartes sur fond sombre, survol du bouton `primary` |
| `border-brand-navy-border` | `#0a3675` | Séparateurs sur fond sombre |
| `text-brand-blue` | `#002860` | Bleu exact du logo « FANI » — mots accentués et liens sur fond clair (**14.26:1 AAA**) |
| `bg-brand-blue-soft` | `#edf4fc` | Fond doux des badges sur fond clair |
| `bg-brand-gold` / `text-brand-gold` | `#ffa000` | Orange-or du logo « IMPACT » — CTA `accent` et accents sur fond sombre (**8.41:1 AAA** avec `brand-navy`) |
| `hover:bg-brand-gold-hover` | `#ffb52e` | Survol du bouton `accent` (**9.74:1 AAA**) |
| `text-brand-gold-text` | `#b85200` | Orange chaleureux lisible sur fond clair (**4.95:1 AA** sur blanc) |
| `bg-brand-green` / `text-brand-green` | `#007a55` | Vert émeraude du logo « LAB » — badges, puces et croissance sur fond clair (**5.36:1 AA**) |
| `text-brand-green-light` | `#10c48b` | Vert émeraude lumineux sur fond sombre (**7.60:1 AAA** sur `brand-navy`) |
| `bg-brand-green-soft` | `#eaf9f3` | Fond doux des badges de réassurance (`4.94:1 AA` avec `brand-green`) |

### États
| Token Tailwind | Valeur | Rôle |
|---|---|---|
| `bg-success` / `text-success` | `#007a55` | Succès formulaire, CTA WhatsApp |
| `text-destructive` / `border-destructive` | `#b91c1c` | Erreurs de validation |

---

## 2. Typographie (`src/app/layout.tsx`)

- **Texte & Titres (`font-sans` / `font-heading`)** : `Poppins` (`400`, `500`, `600`, `700`, `800`).
- **Repères techniques (`font-mono`)** : `JetBrains Mono` (`500`, `700`) — utilisé uniquement pour les numéros (`01`, `Étape 01`) et micro-étiquettes.
- **Échelle de titres** :
  - `h1` (Hero) : `text-4xl sm:text-5xl lg:text-6xl font-extrabold`
  - `h2` (Section) : géré automatiquement par `SectionHeader` (`text-3xl sm:text-4xl lg:text-5xl font-extrabold`)
  - `h3` (Carte) : `text-lg` à `text-2xl font-extrabold`

---

## 3. Primitives UI (`src/components/ui/`)

| Composant | Fichier | Variantes / Usage |
|---|---|---|
| `Button` / `buttonVariants` | `button.tsx` | **4 variantes** : `primary` (fond clair), `accent` (fond sombre), `outline`, `outline-dark`. **3 tailles** : `sm`, `md`, `lg`. Utiliser `buttonVariants()` sur tous les `<Link>` CTA. |
| `Badge` | `badge.tsx` | **4 variantes** : `light` (eyebrow fond clair), `dark` (eyebrow fond sombre), `hero` (badge sur Hero/CTA), `success` (délais / confirmation). |
| `PageHero` | `page-hero.tsx` | Section Hero unifiée, alignée à gauche (`max-w-7xl`) avec mode split (`aside`), points clés de réassurance (`highlights`), image optimisée et voile directionnel (`size="home \| page"`). |
| `MetricsBar` | `metrics-bar.tsx` | Bandeau de chiffres clés et engagements en 4 colonnes séparées par filets nets (`gap-px bg-border`), `tabular-nums`. |
| `Section` & `SectionHeader` | `section.tsx` | Conteneur de section standard (`max-w-7xl`, `scroll-mt-24`, `tone="white \| surface \| navy"`, `spacing="default \| compact"`) + en-tête unifié (`align="left \| center"`). |
| `CtaBanner` | `cta-banner.tsx` | Bannière de conversion sombre en bas de page (`Home`, `À propos`, `Nos expertises`). |
| `Card` | `card.tsx` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`. |
| `Input`, `Textarea`, `Select`, `Label` | `input.tsx`, `textarea.tsx`, `select.tsx`, `label.tsx` | Champs de formulaire homogènes (`rounded-xl`, `h-11`), état d'erreur automatique via `aria-invalid`. |
| `MotionProvider`, `FadeIn`, `ScaleIn`, `StaggerContainer`, `StaggerItem` | `animated.tsx` | Animations au défilement respectant `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`). Ne pas utiliser sur le contenu Hero au-dessus de la ligne de flottaison (LCP). |
| `SocialIcon` | `SocialIcons.tsx` | Icônes vectorielles des réseaux sociaux (`linkedin`, `whatsapp`, `facebook`, `instagram`, `youtube`, `tiktok`). |

---

## 4. Règles d'utilisation

1. **Pas de couleurs hexadécimales en dur** : utiliser les tokens (`bg-brand-navy`, `text-brand-gold`, `text-brand-blue`, etc.).
2. **Un seul style de bouton par contexte** : `variant="primary"` sur fond clair, `variant="accent"` sur fond sombre (`brand-navy`).
3. **Affordance honnête** : seuls les éléments réellement cliquables (`<Link>`, `<button>`) reçoivent une élévation au survol (`hover:-translate-y-1`).
4. **Accessibilité par défaut** : zones tactiles ≥ `44×44px`, focus clavier visible (`focus-visible:ring-2`), contraste ≥ `4.5:1`.
5. **Sobriété iconographique** : réserver les icônes aux contrôles fonctionnels (menu mobile, chevron `<select>`, états de formulaire, flèches directionnelles sur les liens clés) et privilégier la typographie, la numérotation (`01–09`) et des puces discrètes pour structurer le contenu.
