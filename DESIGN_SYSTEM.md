# Design System — FANI IMPACT LAB

Système minimaliste, lisible et sans éléments superflus. Toute l'interface repose sur une seule source de vérité : [`src/app/globals.css`](src/app/globals.css) et les primitives de [`src/components/ui/`](src/components/ui/).

---

## 1. Tokens de couleurs (`src/app/globals.css`)

### Surfaces & Texte (fond clair)
| Token Tailwind | Valeur | Rôle |
|---|---|---|
| `bg-background` | `#ffffff` | Fond principal des pages et cartes |
| `bg-surface` | `#fafaf9` | Alternance de sections et fonds secondaires |
| `text-foreground` | `#0c0a09` | Titres et textes principaux |
| `text-muted-foreground` | `#57534e` | Métadonnées, numéros d'étapes, placeholders (AA ≥ 4.8:1) |
| `border-border` / `border-input` | `#e7e5e4` / `#d6d3d1` | Bordures de cartes et champs de formulaire |
| `ring-ring` | `#1e40af` | Anneau de focus clavier sur fond clair |

### Identité de marque (Bleu Marine & Or)
| Token Tailwind | Valeur | Rôle & Contraste WCAG 2.2 |
|---|---|---|
| `bg-brand-navy` | `#061224` | Heroes, sections sombres, Footer, bouton `primary` |
| `bg-brand-navy-surface` | `#0b1e3d` | Cartes sur fond sombre, survol du bouton `primary` |
| `border-brand-navy-border` | `#172554` | Séparateurs sur fond sombre |
| `text-brand-blue` | `#1e3a8a` | Mots accentués dans les titres, icônes et liens sur fond clair |
| `bg-brand-blue-soft` | `#eff6ff` | Fond doux des badges et conteneurs d'icônes |
| `bg-brand-gold` / `text-brand-gold` | `#fcbb00` | Accent sur fond sombre et bouton `accent` (**10.92:1 AAA** avec `brand-navy`) |
| `hover:bg-brand-gold-hover` | `#ffd236` | Survol du bouton `accent` |
| `text-brand-gold-text` | `#b75000` | Accent doré lisible sur fond clair (**5.05:1 AA** sur blanc) |

### États
| Token Tailwind | Valeur | Rôle |
|---|---|---|
| `bg-success` / `text-success` | `#065f46` | Succès formulaire, CTA WhatsApp |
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
| `PageHero` | `page-hero.tsx` | Section Hero unifiée, alignée à gauche (`max-w-7xl`) avec image de fond optimisée et voile directionnel (`size="home \| page"`). |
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
