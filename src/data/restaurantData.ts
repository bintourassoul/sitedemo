export interface ScrollChapter {
  id: string;
  routeLabel: string;
  kicker?: string;
  title: string;
  body: string;
  tags?: string[];
  image: string;
  showHeroActions?: boolean;
  showSealActions?: boolean;
  minHeightVh: number;
}

export interface DishItem {
  name: string;
  price: string;
  description?: string;
  signature?: boolean;
}

export interface MenuSectionGroup {
  lead?: string;
  title: string;
  items: DishItem[];
}

export interface MenuCategory {
  id: string;
  num: string;
  label: string;
  plateImage: string;
  plateCaption: string;
  spinPlate: boolean;
  sections: MenuSectionGroup[];
}

export interface LieuSpace {
  roman: string;
  name: string;
  description: string;
  image: string;
  alt: string;
}

export interface GalleriaItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export const RESTAURANT_INFO = {
  name: 'Site de Démo',
  tagline: 'Cucina tipica & table d’auteur · Dakar',
  shortLocation: 'Plateau, Dakar · Sénégal',
  streetAddress: '28 avenue du Président Léopold Sédar Senghor',
  district: 'Plateau, Dakar · Sénégal',
  phoneDisplay: '+221 77 842 10 10',
  phoneRaw: '+221778421010',
  whatsappNumber: '221778421010',
  email: 'contact@sitededemo-dakar.sn',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Avenue+Leopold+Sedar+Senghor+Plateau+Dakar+Senegal',
  socials: {
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com',
    facebook: 'https://facebook.com',
  },
  hours: [
    { days: 'Lundi au vendredi', schedule: '12h00 à 15h00 · 19h00 à 23h00' },
    { days: 'Samedi', schedule: '19h00 à 23h30' },
    { days: 'Dimanche', schedule: 'Fermé' },
  ],
};

export const SCROLL_CHAPTERS: ScrollChapter[] = [
  {
    id: 'seuil',
    routeLabel: 'Le seuil',
    kicker: 'Table d’exception · Dakar, Plateau',
    title: 'L’art de recevoir au cœur de Dakar.',
    body: 'Au cœur du Plateau, sur l’avenue Léopold Sédar Senghor, une double porte vitrée bordée de laiton s’ouvre sur le velours, le marbre et le feu de bois. Faites défiler pour entrer chez Site de Démo.',
    image: 'images/scene-seuil.jpg',
    showHeroActions: true,
    minHeightVh: 135,
  },
  {
    id: 'escalier',
    routeLabel: 'Le four',
    title: 'La flamme dorée vous accueille dès l’entrée.',
    body: 'Derrière le comptoir de marbre noir veiné, le dôme de mosaïque d’or rayonne doucement. Le parfum du bois d’olivier, du romarin frais et de la pâte levée suspend aussitôt l’agitation dakaroise.',
    tags: ['Mosaïque d’or', 'Feu de bois', 'Marbre noir'],
    image: 'images/scene-forno.jpg',
    minHeightVh: 145,
  },
  {
    id: 'verriere',
    routeLabel: 'La verrière',
    title: 'Sous la verrière, un jardin suspendu.',
    body: 'En levant les yeux, le plafond devient treille nocturne. Feuillages grimpants, éclats ambrés et lustres opaline veillent sur les conversations, des déjeuners ensoleillés jusqu’aux nuits du Plateau.',
    image: 'images/scene-verriere.jpg',
    minHeightVh: 145,
  },
  {
    id: 'salle',
    routeLabel: 'La salle',
    title: 'Velours, marbre et lumière basse.',
    body: 'Banquettes caramel, fauteuils bordeaux, marbre de Carrare et lampes de laiton brossé. Un écrin intimiste pensé pour la discrétion, la confidence et le plaisir de prendre son temps à Dakar.',
    tags: ['Déjeuner', 'Dîner', 'Du lundi au samedi'],
    image: 'images/scene-salle.jpg',
    minHeightVh: 145,
  },
  {
    id: 'table',
    routeLabel: 'La table',
    kicker: 'La signature',
    title: 'Et puis, l’assiette arrive.',
    body: 'Pâtes fraîches façonnées chaque matin, truffe noire, bœuf Black Angus et poissons nobles de la côte dakaroise. Chaque dressage célèbre la générosité méditerranéenne et l’élégance de la maison.',
    image: 'images/scene-bar.jpg',
    showSealActions: true,
    minHeightVh: 155,
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'antipasti',
    num: '01',
    label: 'Antipasti',
    plateImage: 'images/plate-antipasti.jpg',
    plateCaption: 'Carpaccio de bœuf Black Angus, copeaux de truffe noire & Parmigiano 24 mois',
    spinPlate: true,
    sections: [
      {
        title: 'Entrées et mises en bouche',
        items: [
          {
            name: 'Salade Gustosa du Plateau',
            price: '11 500 F',
            description: 'Jeunes pousses, roquette sauvage, avocat mûr, mangue fraîche du Sénégal et vinaigrette agrumes du chef',
          },
          {
            name: 'Burrata Pugliese & Tomates anciennes',
            price: '12 000 F',
            description: 'Cœur crémeux des Pouilles, huile d’olive vierge infusée au basilic et fleur de sel du Lac Rose',
          },
          {
            name: 'Crudo de Thon Albacore de Dakar',
            price: '15 500 F',
            signature: true,
            description: 'Fines tranches de thon rouge de ligne, zestes de citron vert, câpres de Pantelleria et éclats de pistache',
          },
          {
            name: 'Carpaccio de Saint-Jacques Acidulées',
            price: '15 000 F',
            signature: true,
            description: 'Émulsion au fruit de la passion, huile d’herbes fines et poivre de Penja',
          },
          {
            name: 'Carpaccio de Bœuf Black Angus & Truffe',
            price: '16 500 F',
            signature: true,
            description: 'Copeaux de Parmigiano Reggiano 24 mois, lamelles de truffe noire et pousses de moutarde',
          },
          {
            name: 'L’Original Caesar façon Maison',
            price: '14 000 F',
            signature: true,
            description: 'Cœur de sucrine grillé, volaille fermière dorée, croûtons à l’ail confit et parmesan affiné',
          },
          {
            name: 'Arancini Mozzarella di Bufala e Tartufo',
            price: '12 500 F',
            description: 'Beignets croustillants de risotto sicilien au cœur fondant de mozzarella fumée et crème de truffe',
          },
          {
            name: 'Trio de Bruschettas Artisanales',
            price: '13 000 F',
            description: 'Pain au levain grillé au feu de bois : stracciatella-truffe, bresaola d’Angus et tomates confites',
          },
          {
            name: 'Grand Plateau de Fromages & Charcuteries fines',
            price: '18 000 F',
            description: 'Sélection affinée pour deux convives, confiture de figues noires et gressins maison au romarin',
          },
        ],
      },
    ],
  },
  {
    id: 'primi',
    num: '02',
    label: 'Primi',
    plateImage: 'images/plate-pasta.jpg',
    plateCaption: 'Mafalde fraîches préparées dans la meule de Parmigiano & truffe noire',
    spinPlate: true,
    sections: [
      {
        title: 'Pâtes fraîches maison & Risotti',
        items: [
          {
            name: 'Spaghetti al Pomodoro San Marzano',
            price: '13 500 F',
            description: 'Tomates mûries au volcan, basilic frais cueilli du jour et stracciatella onctueuse',
          },
          {
            name: 'Penne all’Arrabbiata Verace',
            price: '14 000 F',
            description: 'Sauce tomate réduite à l’ail doux, piment calabrais et persil plat',
          },
          {
            name: 'Spaghetti Cacio e Pepe en Meule',
            price: '17 500 F',
            signature: true,
            description: 'Poivre noir torréfié au mortier, finition minute dans notre meule de Pecorino Romano',
          },
          {
            name: 'Mafalde al Tartufo Nero',
            price: '21 500 F',
            signature: true,
            description: 'Rubans de pâtes fraîches enrobés dans la meule de parmesan et carpaccio de truffe fraîche',
          },
          {
            name: 'Linguine aux Langoustes des Almadies',
            price: '23 500 F',
            signature: true,
            description: 'Médaillons de langouste rôtie, bisque corsée aux tomates cerises confites et basilic',
          },
          {
            name: 'Pappardelle Ragu de Black Angus 6 heures',
            price: '18 500 F',
            description: 'Effiloché de bœuf mijoté lentement aux herbes toscanes et copeaux de vieux parmesan',
          },
          {
            name: 'Risotto Acquerello aux Fruits de Mer',
            price: '19 500 F',
            description: 'Riz carnaroli grand cru, gambas sauvages, calamars, palourdes et touche safranée',
          },
          {
            name: 'Raviolo Géant Ricotta, Cœur Jaune Coulant & Truffe',
            price: '19 000 F',
            signature: true,
            description: 'Beurre noisette à la sauge croustillante et émulsion de Parmigiano',
          },
        ],
      },
    ],
  },
  {
    id: 'secondi',
    num: '03',
    label: 'Secondi',
    plateImage: 'images/plate-mer.jpg',
    plateCaption: 'Dos de Thiof de ligne rôti sur peau & Saint-Jacques nacrées au beurre safrané',
    spinPlate: true,
    sections: [
      {
        title: 'Poissons de l’Atlantique & Viandes d’exception',
        items: [
          {
            name: 'Dos de Thiof Blanc de Ligne Rôti',
            price: '18 500 F',
            signature: true,
            description: 'Pêche locale du jour à Dakar, vierge méditerranéenne aux câpres, olives taggiasche et citron confit',
          },
          {
            name: 'Noix de Saint-Jacques Dorées au Beurre Demi-Sel',
            price: '19 500 F',
            description: 'Mousseline soyeuse de petits pois à la menthe fraîche et tuile au parmesan',
          },
          {
            name: 'Filet de Sole de Roche Meunière',
            price: '17 000 F',
            description: 'Beurre noisette citronné, câpres fines et pommes grenaille rôties au thym',
          },
          {
            name: 'Escalope de Veau à la Milanaise sur l’Os',
            price: '21 500 F',
            signature: true,
            description: 'Panure dorée au beurre clarifié, roquette sauvage et tomates datterini',
          },
          {
            name: 'Tagliata d’Entrecôte Aberdeen Angus (320g)',
            price: '28 000 F',
            description: 'Saisie à la braise, lit de roquette, tomates confites, balsamique vieilli 12 ans et parmesan',
          },
          {
            name: 'Carré d’Agneau en Croûte d’Herbes',
            price: '25 500 F',
            signature: true,
            description: 'Jus corsé au romarin et ail noir confit',
          },
          {
            name: 'Filet Mignon de Bœuf Black Angus Fumant (Pour 2)',
            price: '34 000 F',
            signature: true,
            description: 'Découpé en salle, servi avec deux accompagnements et deux sauces maison au choix',
          },
        ],
      },
      {
        title: 'Accompagnements & Garnitures',
        items: [
          { name: 'Pommes grenaille rôties au romarin', price: '4 500 F' },
          { name: 'Purée de patate douce au beurre noisette', price: '4 500 F' },
          { name: 'Légumes du marché grillés au feu de bois', price: '4 500 F' },
          { name: 'Poêlée de champignons forestiers en persillade', price: '4 500 F' },
          { name: 'Purée onctueuse à la truffe noire', price: '6 500 F' },
          { name: 'Frites maison au parmesan & huile de truffe', price: '6 500 F' },
        ],
      },
      {
        title: 'Sauces Maison',
        items: [
          { name: 'Poivre vert concassé de la Maison', price: '1 000 F' },
          { name: 'Crème de morilles & champignons', price: '1 500 F' },
          { name: 'Sauce Vierge aux herbes fraîches', price: '1 000 F' },
          { name: 'Crème de Gorgonzola doux', price: '1 500 F' },
        ],
      },
    ],
  },
  {
    id: 'dolci',
    num: '04',
    label: 'Dolci',
    plateImage: 'images/plate-dolce.jpg',
    plateCaption: 'Tiramisu Signature & sphère chocolat-pistache de Bronte à la feuille d’or',
    spinPlate: true,
    sections: [
      {
        title: 'Desserts & Douceurs Pâtissières',
        items: [
          {
            name: 'Profiterole Géant & Chocolat Noir Chaud 70%',
            price: '12 500 F',
            description: 'Chou craquelin, glace vanille Bourbon de Madagascar et chocolat coulant versé à table',
          },
          {
            name: 'Cœur Coulant Pistache de Bronte',
            price: '13 500 F',
            signature: true,
            description: 'Servi tiède avec son gelato artisanal à la pistache torréfiée',
          },
          {
            name: 'La Brioche Perdue Caramélisée',
            price: '12 500 F',
            description: 'Caramel beurre salé, éclats de noix de pécan et glace fleur de lait',
          },
          {
            name: 'Panna Cotta Vanille & Mangue Rôtie du Sénégal',
            price: '10 500 F',
            description: 'Infusion à la citronnelle fraîche et coulis acidulé passion',
          },
          {
            name: 'Le Grand Plateau de Douceurs à Partager',
            price: '21 000 F',
            description: 'Dégustation du chef : mini tiramisu, panna cotta, fondant chocolat, gelato et fruits exotiques',
          },
        ],
      },
      {
        title: 'Tiramisu Signature façon Site de Démo',
        items: [
          {
            name: 'L’Authentique Classico au Café Espresso',
            price: '13 500 F',
            signature: true,
            description: 'Mascarpone aérien, biscuits savoiardi imbibés minute et cacao amer Valrhona',
          },
          {
            name: 'Tiramisu Pistache & Éclats de Pralin',
            price: '14 500 F',
          },
          {
            name: 'Tiramisu Spéculoos & Caramel Ambré',
            price: '13 500 F',
          },
        ],
      },
    ],
  },
  {
    id: 'boissons',
    num: '05',
    label: 'Boissons',
    plateImage: 'images/plate-cocktail.jpg',
    plateCaption: 'L’Élixir du Plateau — Hibiscus bissap infusé, prosecco brut & agrumes confits',
    spinPlate: false,
    sections: [
      {
        title: 'Cocktails Signature · L’Esprit de Dakar',
        items: [
          {
            name: 'Plateau Spritz Rubis',
            price: '9 500 F',
            signature: true,
            description: 'Réduction de fleur de bissap aux épices douces, Prosecco Superiore, eau pétillante et orange sanguine',
          },
          {
            name: 'Negroni Ambré au Café Torréfié',
            price: '10 500 F',
            signature: true,
            description: 'Gin botanique, vermouth rouge antica formula, Campari infusé aux grains d’arabica',
          },
          {
            name: 'Gorée Sunset Sour',
            price: '10 000 F',
            description: 'Rhum ambré vieilli, nectar velouté de bouye, citron vert pressé et amertume aromatique',
          },
          {
            name: 'Bellini Mangue Kent & Pêche Blanche',
            price: '9 500 F',
            description: 'Purée de mangue fraîche du terroir sénégalais et bulles italiennes glacées',
          },
        ],
      },
      {
        title: 'Créations Sans Alcool & Eaux Fines',
        items: [
          {
            name: 'Virgin Spritz Hibiscus & Gingembre Frais',
            price: '6 500 F',
            signature: true,
            description: 'Infusion glacée de bissap rouge, gingembre pressé minute, tonic artisanal et menthe',
          },
          {
            name: 'Élixir Détox Citronnelle & Ditakh',
            price: '6 000 F',
          },
          {
            name: 'San Pellegrino / Acqua Panna (75 cl)',
            price: '4 500 F',
          },
          {
            name: 'Espresso Italien, Macchiato ou Thé en Feuilles',
            price: '3 000 F',
          },
        ],
      },
    ],
  },
  {
    id: 'vins',
    num: '06',
    label: 'La Cave',
    plateImage:
      'https://images.pexels.com/photos/34981128/pexels-photo-34981128.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1000',
    plateCaption: 'Sélection du sommelier · Grands crus d’Italie et de France servis à température de cave',
    spinPlate: false,
    sections: [
      {
        lead: 'Voyage au cœur des vignobles italiens…',
        title: 'Toscane, Piémont & Sicile',
        items: [
          {
            name: 'Chianti Classico Riserva DOCG',
            price: 'Verre 7 000 F · Bouteille 38 000 F',
            signature: true,
            description: 'Notes de cerise noire, violette et épices fines. L’allié naturel de nos pâtes fraîches et viandes grillées.',
          },
          {
            name: 'Barolo DOCG — Piémont',
            price: 'Bouteille 85 000 F',
            signature: true,
            description: 'Grand vin de garde aux arômes de truffe, rose séchée et cuir noble.',
          },
          {
            name: 'Grillo di Sicilia DOC (Blanc)',
            price: 'Verre 6 000 F · Bouteille 34 000 F',
            description: 'Blanc sec et minéral aux notes d’agrumes et fleurs blanches, idéal sur le thiof et les carpaccios.',
          },
          {
            name: 'Prosecco Valdobbiadene Superiore Brut',
            price: 'Verre 6 500 F · Bouteille 36 000 F',
          },
        ],
      },
      {
        lead: 'Cap sur les grands terroirs français…',
        title: 'Bourgogne, Bordeaux & Provence',
        items: [
          {
            name: 'Chablis Premier Cru — Bourgogne',
            price: 'Bouteille 54 000 F',
            signature: true,
            description: 'Tension minérale remarquable, notes de pierre à fusil et beurré délicat en finale.',
          },
          {
            name: 'Pommard — Côte de Beaune',
            price: 'Bouteille 88 000 F',
            signature: true,
            description: 'Pinot noir profond aux fruits rouges mûrs, structure soyeuse et grande longueur.',
          },
          {
            name: 'Côtes de Provence Cru Classé (Rosé)',
            price: 'Verre 6 500 F · Bouteille 37 000 F',
            description: 'Robe pâle cristalline, pêche de vigne et fraîcheur saline pour les déjeuners dakarois.',
          },
        ],
      },
    ],
  },
];

export const LIEUX_DATA: LieuSpace[] = [
  {
    roman: 'I',
    name: 'Il Forno',
    description:
      'Un dôme de mosaïque dorée, la braise rougeoyante, le comptoir de marbre noir et ses assises de velours. Le feu vous accueille dès les premiers pas.',
    image: 'images/scene-forno.jpg',
    alt: 'Four artisanal en mosaïque dorée derrière le comptoir de marbre noir',
  },
  {
    roman: 'II',
    name: 'La Salle des Gravures',
    description:
      'Boiseries sombres, fauteuils profonds et murs ponctués d’œuvres et de gravures encadrées d’or, éclairés à la lueur chaude des lampes de table.',
    image: 'images/scene-salle.jpg',
    alt: 'Salle intimiste aux banquettes de velours et marbre blanc éclairée à la bougie',
  },
  {
    roman: 'III',
    name: 'La Verrière',
    description:
      'Sous un ciel de vignes et de feuillages illuminés, banquettes caramel, marbre blanc veiné et lustres opaline prolongent la douceur des soirées dakaroises.',
    image: 'images/scene-verriere.jpg',
    alt: 'Salle sous la verrière végétalisée de nuit',
  },
  {
    roman: 'IV',
    name: 'Il Bar d’Ambre',
    description:
      'Étagères ambrées rétroéclairées, comptoir en marbre vert antique, élixirs signature infusés aux saveurs locales et grands flacons d’Italie et de France.',
    image: 'images/scene-bar.jpg',
    alt: 'Bar nocturne aux étagères ambrées et comptoir de marbre vert',
  },
];

export const GALLERIA_ITEMS: GalleriaItem[] = [
  {
    id: 'g-01',
    title: 'Mafalde al Tartufo',
    subtitle: 'Pâtes fraîches & truffe noire',
    image: 'images/plate-pasta.jpg',
  },
  {
    id: 'g-02',
    title: 'Sous la verrière',
    subtitle: 'Jardin suspendu au Plateau',
    image: 'images/scene-verriere.jpg',
  },
  {
    id: 'g-03',
    title: 'Carpaccio Black Angus',
    subtitle: 'Parmigiano 24 mois & truffe',
    image: 'images/plate-antipasti.jpg',
  },
  {
    id: 'g-04',
    title: 'L’heure de l’aperitivo',
    subtitle: 'Plateau Spritz Rubis',
    image: 'images/plate-cocktail.jpg',
  },
  {
    id: 'g-05',
    title: 'L’art du sommelier',
    subtitle: 'Grands crus servis au verre',
    image:
      'https://images.pexels.com/photos/34981128/pexels-photo-34981128.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  },
  {
    id: 'g-06',
    title: 'Retour de pêche dakaroise',
    subtitle: 'Thiof de ligne & Saint-Jacques',
    image: 'images/plate-mer.jpg',
  },
  {
    id: 'g-07',
    title: 'Velours & confidence',
    subtitle: 'La salle à la tombée du soir',
    image: 'images/scene-salle.jpg',
  },
  {
    id: 'g-08',
    title: 'Haute pâtisserie',
    subtitle: 'Tiramisu & pistache de Bronte',
    image: 'images/plate-dolce.jpg',
  },
  {
    id: 'g-09',
    title: 'Dressage de cristal',
    subtitle: 'L’attention du moindre détail',
    image:
      'https://images.pexels.com/photos/31615964/pexels-photo-31615964.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  },
  {
    id: 'g-10',
    title: 'Il Forno d’Or',
    subtitle: 'Braise vive & mosaïque dorée',
    image: 'images/scene-forno.jpg',
  },
  {
    id: 'g-11',
    title: 'Le seuil du 28 Senghor',
    subtitle: 'Derrière la double porte vitrée',
    image: 'images/scene-seuil.jpg',
  },
  {
    id: 'g-12',
    title: 'Il Bar d’Ambre',
    subtitle: 'Dernier verre dans la nuit de Dakar',
    image: 'images/scene-bar.jpg',
  },
];
