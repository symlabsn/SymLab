# Design system de SymLab

Interface claire, bleu scientifique, un accent par discipline (maquette d'accueil et plan
du site de décembre 2026 : `docs/design/reference/`). Les PNG de référence orientent le
style ; leurs textes ne font pas foi.

Sources dans le code :

| Fichier | Rôle |
|---|---|
| `src/app/theme.css` | jetons (couleurs, typographie, rayons, ombre) et composants de base (boutons, puces, pastilles, champs) |
| `src/app/site.css` | en-tête, barre du bas, mises en page des rubriques (`.rub-*`), bibliothèque (`.bib-*`), états, catalogue des simulations |
| `src/app/accueil.css` | page d'accueil |
| `src/app/courses/lecon.css` | lecture d'un cours |
| `src/app/labo/labo.css` | laboratoire d'investigation |

## 1. Principes

1. **Clair et lisible** : fond clair (`--bg`), cartes blanches (`--surface`), texte foncé
   (`--ink`). Contraste AA au minimum pour tout texte.
2. **Bleu scientifique** pour l'action principale (`--lab`), bleu nuit pour l'en-tête
   (`--nav-1` → `--nav-2`).
3. **Une couleur par discipline**, toujours accompagnée d'un mot ou d'une icône (jamais la
   couleur seule) : mathématiques `--ma`, physique-chimie `--pc`, SVT `--svt`,
   programmation `--prog`.
4. **Honnêteté visible** : ce qui n'existe pas encore porte la pastille « En préparation »
   (`.pill.warn`) ; un contenu non relu porte son statut (voir la bibliothèque).
5. **Téléphone d'abord** : cibles tactiles de 44 px au moins, une colonne sous 720 px, pas
   de défilement horizontal.
6. **Animations sobres** : courtes, et coupées quand le système demande moins
   d'animations (`prefers-reduced-motion`).

## 2. Jetons

### Couleurs de l'interface (thème clair)

| Jeton | Valeur | Usage |
|---|---|---|
| `--nav-1`, `--nav-2` | `#0A2257`, `#1346A8` | dégradé de l'en-tête et des bandeaux de rubrique |
| `--bg` | `#F2F6FC` | fond de page |
| `--surface`, `--surface-2` | `#FFFFFF`, `#E7EEF8` | cartes ; fonds secondaires |
| `--ink`, `--muted` | `#0D1B33`, `#4A5B76` | texte ; texte secondaire |
| `--line` | `#D2DCEB` | bordures |
| `--lab`, `--lab-strong`, `--lab-soft` | `#1553C1`, `#0E3F98`, `#DDE8FB` | action principale, survol, fond doux |
| `--sun`, `--sun-soft`, `--sun-ink` | `#F5B000`, `#FFF1C7`, `#6A4700` | appel à l'action jaune, mise en avant |
| `--ok`, `--warn`, `--bad` (+ `-soft`) | vert, ambre, rouge | réussite, avertissement, erreur |
| `--ma`, `--pc`, `--svt`, `--prog` (+ `-soft`) | `#3347CF`, `#0A716D`, `#1A7437`, `#6D3FD9` | disciplines |

Le fichier définit aussi les couleurs des objets du laboratoire (`--mat-*`, `--bbt-*`,
`--water`, `--glass`…) et un jeu sombre appliqué sous `[data-theme="dark"]` (scènes 3D).

### Typographie, formes

| Jeton | Valeur |
|---|---|
| `--display`, `--body` | Lato (auto-hébergée, `src/app/polices`) |
| `--script` | Caveat (accroches manuscrites de l'accueil) |
| `--mono` | police à chasse fixe du système |
| `--fs-xs` … `--fs-2xl` | 0,75 rem → 2 rem |
| `--r-sm`, `--r-md`, `--r-lg` | 8, 14, 22 px |
| `--shadow` | ombre douce bleutée des cartes |

## 3. Mises en page

Une page de rubrique suit toujours le même squelette :

```jsx
<div className="rub">
  <header className="rub-tete">         {/* bandeau bleu nuit */}
    <p className="eyebrow">Rubrique</p>
    <h1>Titre</h1>
    <p>Une phrase qui dit à quoi sert la page.</p>
  </header>
  <section className="rub-section">…</section>   {/* sections empilées */}
</div>
<Footer />
```

`.rub-grille` range des cartes `.rub-carte` (260 px minimum), `.rub-lien` fait une ligne
cliquable avec chevron, `.rub-note` un encadré d'avertissement. La mise en page racine
(`src/app/layout.js`) fournit l'en-tête, le bandeau hors ligne, le `<main>` et la barre
du bas du téléphone : une page ne crée pas un second `<main>`.

## 4. Composants

Voir `component-inventory.md` pour la liste complète et leur emplacement.

- **Boutons** : `.btn-sym` + `.btn-sym-primary` (bleu), `-ghost` (contour), `-sun`
  (jaune, appel principal de l'accueil), `-danger` (effacement), `-sm` (compact).
- **Pastilles** : `.pill`, `.pill.ok`, `.pill.warn`.
- **Puces de filtre** : `.chips` > `button.chip[aria-pressed]`.
- **Champs** : `.input-sym` (saisie et liste déroulante, 44 px de haut).
- **États** : `Chargement`, `EtatVide`, `EtatErreur` (`src/components/etats/Etats.jsx`) et
  `BandeauHorsLigne`. Les pages de l'App Router ont `loading.js`, `error.js`,
  `not-found.js` et `global-error.js` à la racine.

## 5. Exceptions connues

| Page | Écart | Quand le reprendre |
|---|---|---|
| `/simulations/[id]` | scène 3D sur fond sombre (lisibilité des objets éclairés) et panneaux sombres | lot du moteur de laboratoire : garder la scène sombre, passer les panneaux en clair |
| `/programming` | page sombre de l'ancien parcours Python | lot 12 (atelier Python/SymPy), qui reconstruit cette page |
| `/labo` | thème du laboratoire d'investigation, déjà basé sur les jetons | rien : il suit le thème clair |
