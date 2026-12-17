/**
 * Contenus éditoriaux des pages par forfait (/taxi-moto-orly…) : ce qu’un passager veut savoir avant
 * de réserver ce trajet précis. Faits publics et stables sur les lieux (position, terminaux, gares),
 * engagements repris des conditions du site ; aucun délai ni chiffre inventé.
 *
 * Un lieu sans fiche reçoit les textes de son type (aéroport ou gare) : la page reste utile sans
 * dupliquer mot pour mot une autre destination.
 */
export type GuideBlock = { icon: string; title: string; text: string };
export type GuideQuestion = { question: string; answer: string };
export type DestinationGuide = {
  // Présentation du lieu, affichée sous l’accroche du trajet
  intro: string;
  // Conseils propres au lieu (terminaux, accès…)
  place: GuideBlock[];
  // Questions propres au lieu, ajoutées à la FAQ (et à son balisage)
  faq: GuideQuestion[];
};

type PlaceGuide = (to: string) => DestinationGuide;

const PLACES: Record<string, PlaceGuide> = {
  Orly: () => ({
    intro:
      "L’aéroport de Paris-Orly se trouve à une quinzaine de kilomètres au sud de Paris. C’est l’axe de l’A6 et de la nationale 7, souvent saturé aux heures de pointe : à moto, votre chauffeur passe dans les ralentissements et vous dépose au plus près de votre terminal.",
    place: [
      {
        icon: "mdi-airplane",
        title: "Quatre terminaux, un seul aéroport",
        text: "Orly compte quatre terminaux : Orly 1 et 2 occupent l’ancien Orly Ouest, Orly 4 l’ancien Orly Sud, et Orly 3 relie les deux. Votre terminal figure sur votre carte d’embarquement ; avec votre numéro de vol, votre chauffeur sait où vous déposer.",
      },
    ],
    faq: [
      {
        question: "Dans quel terminal d’Orly me déposez-vous ?",
        answer:
          "Dans celui de votre vol : Orly 1, 2, 3 ou 4. Indiquez votre numéro de vol à la réservation, votre chauffeur vous dépose au plus près de l’entrée de votre terminal.",
      },
    ],
  }),
  "Roissy-CDG": () => ({
    intro:
      "L’aéroport Paris-Charles de Gaulle, à Roissy, se trouve à environ 25 kilomètres au nord-est de Paris. On y accède par l’autoroute du Nord (A1), l’une des plus chargées d’Île-de-France : à moto, le trajet dépend beaucoup moins des bouchons.",
    place: [
      {
        icon: "mdi-airplane",
        title: "Terminaux 1, 2 et 3",
        text: "Roissy-CDG compte trois terminaux. Le terminal 2, le plus grand, se divise en sept halls, de 2A à 2G. Le hall de votre vol est indiqué sur votre billet : avec votre numéro de vol, votre chauffeur vous dépose devant le bon.",
      },
      {
        icon: "mdi-train",
        title: "CDGVAL entre les terminaux",
        text: "Le CDGVAL, navette automatique gratuite, relie les terminaux 1, 3 et 2. Inutile de vous en servir avec nous : vous êtes déposé directement au terminal de votre vol.",
      },
    ],
    faq: [
      {
        question: "Pouvez-vous me déposer au terminal 2E ou 2F de Roissy ?",
        answer:
          "Oui : votre chauffeur vous dépose au terminal et au hall de votre vol (2A à 2G pour le terminal 2), au plus près de l’entrée. Indiquez votre numéro de vol à la réservation.",
      },
    ],
  }),
  "Le Bourget": () => ({
    intro:
      "L’aéroport du Bourget, au nord de Paris, est le premier aéroport d’aviation d’affaires d’Europe et accueille le Salon international de l’aéronautique. À moto, vous rejoignez votre terminal d’aviation d’affaires sans subir le trafic de l’A1.",
    place: [
      {
        icon: "mdi-airplane",
        title: "Aviation d’affaires et salons",
        text: "Indiquez à la réservation le nom de votre terminal d’aviation d’affaires ou du hall du salon : votre chauffeur vous dépose au plus près de l’entrée.",
      },
    ],
    faq: [],
  }),
  "La Défense": () => ({
    intro:
      "La Défense, à l’ouest de Paris, est le premier quartier d’affaires d’Europe. Sa dalle est réservée aux piétons : votre chauffeur vous dépose au point d’accès le plus proche de votre tour, sans détour par les parkings.",
    place: [
      {
        icon: "mdi-office-building-outline",
        title: "Au plus près de votre tour",
        text: "Précisez le nom de la tour ou l’adresse de votre rendez-vous à la réservation : votre chauffeur choisit la voie d’accès la plus proche de la dalle.",
      },
    ],
    faq: [],
  }),
  "Paris Expo": () => ({
    intro:
      "Paris Expo Porte de Versailles, dans le 15e arrondissement, est le plus grand parc des expositions de Paris. Les jours de salon, les abords sont très chargés : à moto, vous arrivez à l’heure à l’ouverture de votre stand ou de votre rendez-vous.",
    place: [
      {
        icon: "mdi-map-marker-outline",
        title: "Les jours de salon",
        text: "Indiquez le pavillon de votre salon à la réservation : votre chauffeur vous dépose au plus près de l’entrée la plus pratique.",
      },
    ],
    faq: [],
  }),
  "Gare du Nord": () => ({
    intro:
      "La gare du Nord, dans le 10e arrondissement, est la plus fréquentée d’Europe. Elle dessert le nord de la France, la Belgique, les Pays-Bas et Londres en Eurostar : à moto, vous y arrivez à l’heure malgré la circulation des grands boulevards.",
    place: [
      {
        icon: "mdi-train",
        title: "Eurostar : prévoyez les contrôles",
        text: "Pour Londres, les contrôles de sûreté et de passeport ont lieu avant l’embarquement, à l’étage de la gare. Tenez-en compte dans l’heure d’arrivée souhaitée : votre chauffeur s’organise pour la respecter.",
      },
    ],
    faq: [],
  }),
  "Gare de Lyon": () => ({
    intro:
      "La gare de Lyon, dans le 12e arrondissement, dessert en TGV le sud-est de la France, la Suisse et l’Italie. Le quartier, entre Bastille et Bercy, est souvent encombré : à moto, votre chauffeur vous dépose devant la gare à l’heure prévue.",
    place: [
      {
        icon: "mdi-train",
        title: "Voie affichée peu avant le départ",
        text: "La voie de votre train s’affiche en général une vingtaine de minutes avant le départ, et les portes des TGV ferment deux minutes avant. Fixez votre arrivée en conséquence : votre chauffeur s’organise pour la respecter.",
      },
    ],
    faq: [
      {
        question: "À quelle heure arriver à la gare de Lyon ?",
        answer:
          "Les portes des TGV ferment deux minutes avant le départ et la voie s’affiche une vingtaine de minutes avant. Visez une arrivée environ 20 minutes avant votre train : votre chauffeur fixe l’heure de prise en charge pour la respecter.",
      },
    ],
  }),
  "Gare Montparnasse": () => ({
    intro:
      "La gare Montparnasse, entre le 14e et le 15e arrondissement, dessert l’ouest et le sud-ouest de la France en TGV, de la Bretagne à Bordeaux. À moto, vous rejoignez la gare sans dépendre des embouteillages de la rive gauche.",
    place: [],
    faq: [],
  }),
};

// Textes par type : utilisés pour les lieux sans fiche
const FALLBACK: Record<"airport" | "train-station", PlaceGuide> = {
  airport: (to) => ({
    intro: `Pour rejoindre ${to}, la moto évite l’essentiel des ralentissements des autoroutes d’Île-de-France : votre chauffeur vous dépose au plus près de votre terminal, à l’heure prévue.`,
    place: [],
    faq: [],
  }),
  "train-station": (to) => ({
    intro: `Pour rejoindre ${to}, la moto passe là où les voitures restent bloquées : votre chauffeur vous dépose devant la gare, à l’heure prévue.`,
    place: [],
    faq: [],
  }),
};

// Lieux ayant une fiche : exportés vers l’administration (npm run pages:defaults)
export const GUIDE_PLACES = Object.keys(PLACES);

export const destinationGuide = (place: string, kind: "airport" | "train-station"): DestinationGuide =>
  (PLACES[place] ?? FALLBACK[kind])(place);

/**
 * Conseils communs à tous les trajets d’un même type, à la suite des conseils du lieu.
 * Engagements repris des conditions et de la FAQ du site.
 */
export const commonGuideBlocks = (kind: "airport" | "train-station", fromParis = true): GuideBlock[] => [
  !fromParis
    ? // Départ d’une gare (vers La Défense, Paris Expo…) : le chauffeur attend le train
      {
        icon: "mdi-train",
        title: "À l’arrivée de votre train",
        text: "Indiquez votre numéro de train à la réservation : votre chauffeur suit son arrivée en temps réel et vous attend à la gare, même en cas de retard ou d’avance.",
      }
    : kind === "airport"
      ? {
          icon: "mdi-clock-outline",
          title: "À quelle heure partir ?",
          text: "Les compagnies recommandent en général d’arriver deux heures avant un vol international et une heure et demie avant un vol en Europe. Indiquez l’heure d’arrivée souhaitée : votre chauffeur calcule l’heure de prise en charge en tenant compte du trafic.",
        }
      : {
          icon: "mdi-clock-outline",
          title: "À quelle heure partir ?",
          text: "Indiquez l’heure d’arrivée souhaitée à la gare : votre chauffeur calcule l’heure de prise en charge en tenant compte du trafic du moment.",
        },
  {
    icon: "mdi-bag-suitcase-outline",
    title: "Vos bagages",
    text: "Un bagage cabine d’environ 10 kg et un petit sac ou une mallette d’ordinateur voyagent avec vous. Pour une valise plus volumineuse, appelez-nous avant de réserver : nous vous dirons ce qui est possible.",
  },
  {
    icon: "mdi-shield-check-outline",
    title: "Équipé de la tête aux pieds",
    text: "Casque homologué avec intercom, veste, gants et gilet airbag vous sont fournis, ainsi qu’une protection contre la pluie : vous arrivez à destination dans la tenue de votre choix.",
  },
];
