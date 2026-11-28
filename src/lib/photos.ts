/**
 * Photothèque du site — PHOTOS TEMPORAIRES (Unsplash, libres d'usage).
 *
 * Remplacement par les vraies photos SO WORKFIT :
 * écraser simplement le fichier correspondant dans /public/photos/
 * (même nom, même orientation approximative) — aucun code à modifier.
 * `pos` ajuste le cadrage (object-position CSS) si besoin.
 */

/** Préfixe de déploiement (GitHub Pages) — vide en local. */
const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type PhotoKey =
  | "hero"
  | "portraitHome"
  | "portraitAPropos"
  | "priveHome"
  | "privePage"
  | "collectifHome"
  | "collectifPage"
  | "enfants"
  | "jeunesEdito"
  | "football"
  | "nutrition"
  | "perteDePoids"
  | "priseDeMasse"
  | "performance"
  | "footballHeader"
  | "reeducation"
  | "remiseEnForme";

export const photos: Record<
  PhotoKey,
  { src: string; alt: string; pos?: string }
> = {
  hero: {
    src: `${bp}/photos/hero.webp`,
    alt: "Athlète saisissant une barre de musculation dans une salle sombre",
    pos: "center 30%",
  },
  portraitHome: {
    src: `${bp}/photos/portrait-home.webp`,
    alt: "Coach sportif, bras croisés, dans sa salle d'entraînement",
    pos: "center 20%",
  },
  portraitAPropos: {
    src: `${bp}/photos/portrait-apropos.webp`,
    alt: "Portrait d'un coach en salle de sport, lumière chaude",
  },
  priveHome: {
    src: `${bp}/photos/prive-home.webp`,
    alt: "Coach corrigeant la posture d'un client pendant des pompes",
  },
  privePage: {
    src: `${bp}/photos/prive-page.webp`,
    alt: "Coach guidant un client sur rameur en séance individuelle",
  },
  collectifHome: {
    src: `${bp}/photos/collectif-home.webp`,
    alt: "Petit groupe en squat barre lors d'une session collective",
  },
  collectifPage: {
    src: `${bp}/photos/collectif-page.webp`,
    alt: "Session collective avec élastiques de résistance",
  },
  enfants: {
    src: `${bp}/photos/enfants.webp`,
    alt: "Deux enfants courant vers un ballon dans la lumière dorée",
  },
  jeunesEdito: {
    src: `${bp}/photos/jeunes-edito.webp`,
    alt: "Jeunes joueurs disputant un ballon à l'entraînement",
  },
  football: {
    src: `${bp}/photos/football.webp`,
    alt: "Jeunes footballeurs en plein duel devant le but",
    pos: "center 65%",
  },
  perteDePoids: {
    src: `${bp}/photos/perte-de-poids.webp`,
    alt: "Un homme face au miroir se projette dans sa transformation",
    pos: "70% 25%",
  },
  priseDeMasse: {
    src: `${bp}/photos/prise-de-masse.webp`,
    alt: "Un homme face au miroir se projette dans un physique plus musclé",
    pos: "70% 25%",
  },
  performance: {
    src: `${bp}/photos/performance.webp`,
    alt: "Athlète en squat barre, concentration et technique maîtrisée",
    pos: "72% center",
  },
  footballHeader: {
    src: `${bp}/photos/football-header.webp`,
    alt: "Terrain de football au coucher du soleil",
    pos: "center 55%",
  },
  reeducation: {
    src: `${bp}/photos/reeducation.webp`,
    alt: "Travail d'équilibre sur plateau de proprioception",
    pos: "70% center",
  },
  remiseEnForme: {
    src: `${bp}/photos/remise-en-forme.webp`,
    alt: "Renforcement au sol dans une salle lumineuse",
    pos: "72% center",
  },
  nutrition: {
    src: `${bp}/photos/nutrition.webp`,
    alt: "Ingrédients frais et céréales sur une table en ardoise sombre",
    pos: "18% center",
  },
};
