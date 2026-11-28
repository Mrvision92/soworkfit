/**
 * Configuration centrale SO WORKFIT.
 *
 * Toutes les informations non encore communiquées par le client sont
 * volontairement vides (""). Les composants ne les affichent que si
 * elles sont renseignées — rien n'est inventé.
 */

export const site = {
  name: "SO WORKFIT",
  /** Nom public — la marque plutôt que le nom du coach. */
  coach: "SO WORKFIT",
  experienceYears: 15,
  tagline: "Un coaching qui s'adapte à votre objectif.",

  /** Ville / zone desservie — à renseigner (ex : "Bruxelles"). Utilisée pour le SEO local. */
  city: "",
  /** Adresse complète — à renseigner. Affichée + structured data uniquement si présente. */
  address: "",

  /** URL publique du site (SEO, aperçus de partage, sitemap). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mrvision92.github.io/soworkfit",

  contact: {
    /** Format international, ex : "+32470000000" */
    phone: "",
    /** Numéro WhatsApp au format international sans "+", ex : "32470000000" */
    whatsapp: "",
    email: "",
    instagram: "",
  },

  /**
   * Réservation en ligne (Calendly / Cal.com).
   * Renseigner une URL par parcours pour activer la prise de rendez-vous réelle.
   * Tant que ces URLs sont vides, la page /reserver collecte la demande et
   * propose l'envoi via WhatsApp / e-mail (si renseignés ci-dessus).
   */
  booking: {
    prive: "",
    collectif: "",
    enfants: "",
    football: "",
    appel: "",
  },

  /**
   * Mentions légales — obligatoires pour un site professionnel.
   * À compléter avec les informations officielles de l'activité.
   * Chaque champ n'est affiché que s'il est renseigné.
   */
  legal: {
    /** Nom ou raison sociale de l'éditeur, ex : "Soufiane Benchekh (EI)" */
    editor: "",
    /** Statut juridique, ex : "Entreprise individuelle", "SRL", "SAS" */
    status: "",
    /** Adresse du siège / domiciliation */
    address: "",
    /** N° d'immatriculation : SIRET (France) ou BCE / TVA (Belgique) */
    registration: "",
    /** Directeur·rice de la publication */
    publicationDirector: "",
  },

  /**
   * E-book — page /ebook.
   * checkoutUrl : lien de paiement d'une plateforme qui encaisse ET envoie
   * le PDF automatiquement (Gumroad, Lemon Squeezy, Payhip, Systeme.io…).
   * Tant que checkoutUrl est vide, le bouton affiche « Bientôt disponible ».
   * Les listes décrivent le contenu : à ajuster au contenu réel de l'e-book.
   */
  ebook: {
    title: "Le Programme SO\u00a0WORKFIT",
    subtitle: "Entraînement + nutrition + suivi à distance",
    /** Prix affiché, ex : "29 €" — vide = prix masqué */
    price: "",
    /** Ancien prix barré (optionnel), ex : "39 €" */
    oldPrice: "",
    checkoutUrl: "",
    format: "PDF",
    training: [
      "Un parcours par niveau : débutant, intermédiaire, avancé",
      "Des séances détaillées, prêtes à suivre",
      "Une progression structurée, semaine après semaine",
      "Les consignes techniques pour bien exécuter chaque mouvement",
    ],
    nutrition: [
      "Les bases d'une alimentation adaptée à votre objectif",
      "Des repères simples pour composer vos repas",
      "Les ajustements selon perte de poids ou prise de masse",
      "Une approche durable — pas un régime restrictif",
    ],
    /** Suivi à distance inclus — préciser ici la durée / le canal si besoin */
    followUp: [
      "Un coach professionnel pour répondre à vos questions",
      "Des ajustements selon vos progrès et vos retours",
      "Un accompagnement à distance, où que vous soyez",
      "Vous n'êtes jamais seul face au programme",
    ],
  },

  offers: {
    firstSession: "Première séance offerte",
    nutrition: "Programme alimentaire offert jusqu'à la fin de l'année",
  },
} as const;

export type CoachingId = "prive" | "collectif" | "enfants" | "football";

export const coachings: {
  id: CoachingId;
  num: string;
  title: string;
  audience: string;
  hook: string;
  points: string[];
  cta: string;
  href: string;
}[] = [
  {
    id: "prive",
    num: "01",
    title: "Coaching privé",
    audience: "Adultes — tous niveaux",
    hook: "Un programme construit pour vous, et uniquement pour vous.",
    points: [
      "Perte de poids, prise de masse, remise en forme",
      "Performance, rééducation, reprise du sport",
      "Suivi régulier et objectifs mesurables",
      "Programme alimentaire offert jusqu'à la fin de l'année",
    ],
    cta: "Réserver ma séance offerte",
    href: "/coaching#prive",
  },
  {
    id: "collectif",
    num: "02",
    title: "Coaching collectif",
    audience: "Petits groupes — 6 personnes max.",
    hook: "L'énergie du groupe, le suivi d'un coach.",
    points: [
      "6 personnes maximum par session",
      "Accessible à tous les niveaux",
      "Transformation, condition physique, motivation",
      "Un vrai suivi individuel au sein du groupe",
    ],
    cta: "Tester gratuitement",
    href: "/coaching#collectif",
  },
  {
    id: "enfants",
    num: "03",
    title: "Coaching enfants",
    audience: "7–15 ans — tous niveaux",
    hook: "Bouger, progresser, prendre confiance.",
    points: [
      "Encadrement adapté à l'âge",
      "Motricité, coordination, condition physique",
      "Confiance et plaisir avant tout",
      "15 ans d'expérience dans l'encadrement",
    ],
    cta: "Réserver une séance pour mon enfant",
    href: "/enfants",
  },
  {
    id: "football",
    num: "04",
    title: "Préparation football",
    audience: "Jeunes joueurs — 7–16 ans",
    hook: "Travaille ce qui fait la différence sur le terrain.",
    points: [
      "Explosivité, vitesse, accélération",
      "Coordination, agilité, technique",
      "Endurance et condition physique",
      "Complément individuel au club",
    ],
    cta: "Réserver un entraînement",
    href: "/football",
  },
];

/**
 * Transformations clients — UNIQUEMENT des parcours réels, avec l'accord
 * écrit du client. Photos à déposer dans /public/photos/resultats/.
 * Tant que la liste est vide, le site affiche un encart « bientôt ».
 *
 * Exemple :
 * { avant: "/photos/resultats/karim-avant.jpg", apres: "/photos/resultats/karim-apres.jpg",
 *   prenom: "Karim", objectif: "Perte de poids", duree: "4 mois", resultat: "−9 kg" }
 */
export const transformations: {
  avant: string;
  apres: string;
  prenom: string;
  objectif: string;
  duree: string;
  resultat: string;
}[] = [];

/**
 * Témoignages clients — UNIQUEMENT de vrais avis (copiés d'un message,
 * d'un avis Google, etc.). Liste vide = section masquée.
 *
 * Exemple : { texte: "…", prenom: "Sarah", coaching: "Coaching collectif" }
 */
export const temoignages: {
  texte: string;
  prenom: string;
  coaching: string;
}[] = [];
