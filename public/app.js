const STORAGE_KEY = "nidailleurs.listings.v1";
const CALENDAR_STORAGE_KEY = "nidailleurs.calendar.v1";
const PROFILE_STORAGE_KEY = "nidailleurs.profile.v1";
const RESOURCE_TRACKING_KEY = "nidailleurs.resource-tracking.v1";
const ACCOUNT_USER_KEY = "nidailleurs.account-user.v1";
const ACCOUNT_REVISION_KEY = "nidailleurs.account-revision.v1";
const ACCOUNT_PENDING_KEY = "nidailleurs.account-pending.v1";
const PRIVATE_DOCUMENT_DB = "nidailleurs-private-documents.v1";
const PRIVATE_DOCUMENT_STORE = "documents";
const PRIVATE_DOCUMENT_ID = "identity-document";
const FONT_THEME_KEY = "nidailleurs.font-theme.v1";
const COLOR_THEME_KEY = "nidailleurs.color-theme.v1";
// Keep reading prior browser keys so the rename does not hide existing user data.
const LEGACY_STORAGE_KEYS = {
  listings: "nidatlas.listings.v1",
  calendar: "nidatlas.calendar.v1",
  fontTheme: "nidatlas.font-theme.v1",
  colorTheme: "nidatlas.color-theme.v1",
};
const FONT_THEMES = ["tender", "bubbly", "family", "cabin", "chic", "sunny"];
const DEFAULT_TARGET_DATE = "2027-04-01";
const WORLD_CLOCK_STORAGE_KEY = "nidailleurs.world-clocks.v1";
const WORLD_CLOCK_WEATHER_REFRESH_INTERVAL = 15 * 60 * 1000;
const DEFAULT_WORLD_CLOCKS = [
  { id: "paris", city: "Paris", country: "France", timeZone: "Europe/Paris", latitude: 48.8566, longitude: 2.3522 },
  { id: "lisbon", city: "Lisbonne", country: "Portugal", timeZone: "Europe/Lisbon", latitude: 38.7223, longitude: -9.1393 },
  { id: "new-york", city: "New York", country: "États-Unis", timeZone: "America/New_York", latitude: 40.7128, longitude: -74.006 },
  { id: "bangkok", city: "Bangkok", country: "Thaïlande", timeZone: "Asia/Bangkok", latitude: 13.7563, longitude: 100.5018 },
  { id: "singapore", city: "Singapour", country: "Singapour", timeZone: "Asia/Singapore", latitude: 1.3521, longitude: 103.8198 },
];
const WORLD_CLOCK_FORMATTERS = new Map();
const CALENDAR_EVENTS_PREVIEW_COUNT = 4;
const PREPARATION_TASKS_PREVIEW_COUNT = 6;
const PUBLIC_SHARE_URL = "https://nidailleurs.digitalblueskye.com/";
const FLAT_MAP_WIDTH = 1600;
const FLAT_MAP_HEIGHT = 760;
const FLAT_MAP_LATITUDE_LIMIT = 85;
const FLAT_MAP_MIN_SCALE = 0.8;
const FLAT_MAP_MAX_SCALE = 12;
const FLAT_MAP_LISTING_SCALE = 10;
const MAP_VIEWS = {
  all: { lat: 20, lng: 5, altitude: 2.05, flatScale: 1, bounds: [[-60, -180], [80, 180]] },
  france: { lat: 46.5, lng: 2.2, altitude: 0.35, flatScale: 10, bounds: [[41, -5.5], [51.5, 10]] },
  europe: { lat: 52, lng: 14, altitude: 1.5, flatScale: 3.5, bounds: [[34, -12], [72, 40]] },
  asia: { lat: 8, lng: 115, altitude: 1.4, flatScale: 3.5, bounds: [[-12, 90], [28, 145]] },
};
const DEFAULT_TASKS = [
  "Faire le tri dans mes affaires, sans me presser",
  "Préparer mon dossier de location",
  "Établir mon budget et les frais à prévoir",
  "Prévenir les proches et choisir un coup de main",
  "Organiser les cartons et noter leur contenu",
  "Penser aux contrats, à l’adresse et aux démarches",
];
const EVENT_KINDS = {
  milestone: "Jalon",
  visit: "Visite",
  followup: "Relance",
};
const PROFILE_PRESET_AVATARS = ["🌸", "🏡", "🌿", "☀️", "🐚", "✦"];
const DEFAULT_PROFILE_TEMPLATES = [
  {
    id: "first-contact",
    name: "Premier contact",
    body: "Bonjour 😊 Je souhaitais avoir des informations sur {{annonce}} à {{ville}}. Le logement est-il toujours disponible ? Je prévois de déménager vers {{date}} et je dispose d’un garant. Je recherche un logement pour au moins six mois. Pourriez-vous m’indiquer combien de personnes y vivent, si les transports en commun sont proches et quelles sont les règles de vie en colocation ? Merci beaucoup pour vos réponses. Bien cordialement,\n{{prenom}}",
  },
  {
    id: "friendly-follow-up",
    name: "Petite relance",
    body: "Bonjour 😊 Je me permets de revenir vers vous au sujet de {{annonce}} à {{ville}}. Le logement est-il toujours disponible ? Je serais ravi d’échanger avec vous et de convenir d’une visite. Merci beaucoup et belle journée !\n{{prenom}}",
  },
];
const STATUS = {
  saved: "À contacter",
  application: "Candidature envoyée",
  visit: "Visite prévue",
  waiting: "En attente",
  rejected: "Refusé",
  accepted: "Retenu 🎉",
};
const HOUSING_RESOURCES = [
  {
    id: "carte-des-colocs",
    name: "La Carte des Colocs",
    logoUrl: "https://www.lacartedescolocs.fr/favicon.ico",
    logoFallback: "LC",
    category: "colocation",
    label: "Colocation · France",
    audience: "Âge selon les critères de chaque coloc",
    description: "Recherche par ville sur une carte, chambres et logements entiers. Le site dispose d’alertes e-mail; les critères de chaque coloc restent à vérifier.",
    url: "https://www.lacartedescolocs.fr/",
    sourceUrl: "https://www.lacartedescolocs.com/press",
    action: "Chercher une coloc",
    trackLabel: "Mon alerte est créée",
  },
  {
    id: "appartager",
    name: "Appartager",
    logoUrl: "https://www.appartager.com/favicon.ico",
    logoFallback: "AP",
    category: "colocation",
    label: "Colocation · France",
    audience: "Colocataires et chambres à louer",
    description: "Plateforme dédiée à la colocation, avec profils et annonces modérées. Vérifie les conditions d’accès aux coordonnées et les éventuelles options payantes avant de t’inscrire.",
    url: "https://www.appartager.com/",
    sourceUrl: "https://www.appartager.com/",
    action: "Voir les chambres",
    trackLabel: "Mon compte est prêt",
  },
  {
    id: "leboncoin",
    name: "Leboncoin",
    logoUrl: "https://www.leboncoin.fr/favicon.ico",
    logoFallback: "LBC",
    category: "location",
    label: "Location · France",
    audience: "Grand public",
    description: "Beaucoup d’offres de particuliers et de professionnels. Essaie les filtres « colocation » et les alertes, puis vérifie soigneusement chaque annonce.",
    url: "https://www.leboncoin.fr/",
    sourceUrl: "https://www.leboncoin.fr/",
    action: "Lancer ma recherche",
    trackLabel: "Mon alerte est créée",
  },
  {
    id: "pap",
    name: "PAP",
    logoUrl: "https://www.pap.fr/favicon.ico",
    logoFallback: "PAP",
    category: "location",
    label: "Particulier à particulier",
    audience: "Location et colocation",
    description: "Annonces entre particuliers, filtre « colocation acceptée » et alertes e-mail quand de nouvelles offres correspondent à ta recherche.",
    url: "https://www.pap.fr/",
    sourceUrl: "https://www.pap.fr/locataire/trouver-logement/la-colocation/a1267",
    action: "Créer une alerte",
    trackLabel: "Mon alerte e-mail est créée",
  },
  {
    id: "seloger",
    name: "SeLoger",
    logoUrl: "https://www.seloger.com/favicon.ico",
    logoFallback: "SL",
    category: "location",
    label: "Location · France",
    audience: "Agences et propriétaires",
    description: "Recherche de logements et alertes enregistrées. Tu peux aussi préparer un dossier locataire sur le site et choisir annonce par annonce à qui le transmettre.",
    url: "https://www.seloger.com/",
    sourceUrl: "https://www.seloger.com/locataire/dossier-location",
    action: "Créer une recherche",
    trackLabel: "Mon alerte est créée",
  },
  {
    id: "locservice",
    name: "LocService",
    logoUrl: "https://www.locservice.fr/favicon.ico",
    logoFallback: "LS",
    category: "location",
    label: "Mise en relation inversée",
    audience: "Le propriétaire te contacte",
    description: "Tu déposes une seule recherche, puis les propriétaires compatibles peuvent te proposer leur logement. Consulte le tarif courant et les conditions avant toute souscription.",
    url: "https://www.locservice.fr/colocation/colocataires/",
    sourceUrl: "https://www.locservice.fr/colocation/colocataires/",
    action: "Décrire ma recherche",
    trackLabel: "Mon profil est prêt",
  },
  {
    id: "housinganywhere",
    name: "HousingAnywhere",
    logoUrl: "https://housinganywhere.com/favicon.ico",
    logoFallback: "HA",
    category: "international",
    label: "France · Europe · ailleurs",
    audience: "Moyen et long séjour",
    description: "Chambres et logements dans plusieurs pays, dont la France. Pratique si ton projet s’ouvre à l’Europe ou à l’Asie du Sud-Est; lis les frais et protections avant de réserver.",
    url: "https://housinganywhere.com/",
    sourceUrl: "https://housinganywhere.com/s/Paris--France/long-term-rentals",
    action: "Explorer les logements",
    trackLabel: "Ma recherche est enregistrée",
  },
  {
    id: "spotahome",
    name: "Spotahome",
    logoUrl: "https://www.spotahome.com/favicon.ico",
    logoFallback: "SH",
    category: "international",
    label: "Séjours moyens et longs",
    audience: "Villes européennes, dont Paris",
    description: "Locations meublées avec photos, vidéos ou plans selon les annonces. Certaines durées conviennent à un séjour de six mois; vérifie les frais et la politique d’annulation.",
    url: "https://www.spotahome.com/fr",
    sourceUrl: "https://www.spotahome.com/fr",
    action: "Voir les logements",
    trackLabel: "Ma recherche est enregistrée",
  },
  {
    id: "coliving",
    name: "Coliving.com",
    logoUrl: "https://coliving.com/favicon.ico",
    logoFallback: "C",
    category: "international",
    label: "Coliving · monde",
    audience: "Europe et Asie",
    description: "Espaces meublés et séjours mensuels dans de nombreuses villes, notamment en Asie. Chaque résidence fixe ses propres règles, durée minimale et budget.",
    url: "https://coliving.com/",
    sourceUrl: "https://coliving.com/",
    action: "Explorer les villes",
    trackLabel: "Ma recherche est enregistrée",
  },
  {
    id: "dossierfacile",
    name: "DossierFacile",
    logoUrl: "https://www.dossierfacile.logement.gouv.fr/favicon.svg",
    logoFallback: "DF",
    category: "dossier",
    label: "Service public gratuit",
    audience: "Dossier locataire vérifié",
    description: "Prépare un dossier locataire avec les justificatifs autorisés et un lien de partage sécurisé. Utile pour répondre vite aux annonces; garde ta pièce d’identité séparée et ne l’envoie qu’après vérification.",
    url: "https://www.dossierfacile.logement.gouv.fr/",
    sourceUrl: "https://www.service-public.gouv.fr/particuliers/vosdroits/R51424",
    action: "Préparer mon dossier",
    trackLabel: "Mon dossier est prêt",
  },
  {
    id: "visale",
    name: "Visale",
    logoUrl: "https://www.visale.fr/favicon.ico",
    logoFallback: "V",
    category: "dossier",
    label: "Garant · éligibilité à tester",
    audience: "Certains profils de plus de 30 ans",
    description: "La garantie gratuite peut concerner des salariés de plus de 30 ans selon certains critères (embauche récente, revenus, mobilité ou bail mobilité). Fais le test officiel avant de la mentionner dans un message.",
    url: "https://www.visale.fr/visale-pour-les-locataires/eligibilite/",
    sourceUrl: "https://www.visale.fr/visale-pour-les-locataires/eligibilite/",
    action: "Tester mon éligibilité",
    trackLabel: "Mon test est fait",
  },
];
const REGIONS = {
  france: ["fr"],
  europe: ["al", "ad", "at", "by", "be", "ba", "bg", "hr", "cy", "cz", "dk", "ee", "fi", "fr", "de", "gr", "hu", "is", "ie", "it", "xk", "lv", "li", "lt", "lu", "mt", "md", "mc", "me", "nl", "mk", "no", "pl", "pt", "ro", "ru", "sm", "rs", "sk", "si", "es", "se", "ch", "ua", "gb", "va"],
  asia: ["bn", "kh", "id", "la", "my", "mm", "ph", "sg", "th", "tl", "vn"],
};
const TRAVEL_COUNTRY_ADVICE_URL = "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs";
const TRAVEL_COUNTRY_REGIONS = [
  {
    id: "europe-continentale",
    name: "Europe continentale et frontières du continent",
    icon: "🌍",
    description: "Pays du continent et États transcontinentaux proches; les pays insulaires sont listés à part.",
    countries: [
      { name: "Albanie", flag: "🇦🇱", tip: "Compare Tirana et la côte avant de choisir ta base; les transferts et la saison changent le rythme du séjour." },
      { name: "Andorre", flag: "🇦🇩", tip: "En montagne, vérifie l’accès aux bus, aux commerces et aux routes selon la saison." },
      { name: "Arménie", flag: "🇦🇲", tip: "Si tu quittes Erevan, planifie les transferts régionaux avant de réserver chaque étape." },
      { name: "Autriche", flag: "🇦🇹", tip: "Choisis ton secteur puis vérifie les trains, les bus et le dernier trajet vers l’hébergement, surtout en montagne." },
      { name: "Azerbaïdjan", flag: "🇦🇿", tip: "Vérifie d’abord les formalités et les avis officiels du moment; garde une réservation modifiable." },
      { name: "Bélarus", flag: "🇧🇾", tip: "Commence par les consignes officielles et les formalités actualisées; ne réserve pas sans confirmation de la situation." },
      { name: "Belgique", flag: "🇧🇪", tip: "Compare Bruxelles, Gand, Anvers ou Liège par quartier et par gare; vérifie le trajet après l’arrivée." },
      { name: "Bosnie-Herzégovine", flag: "🇧🇦", tip: "Prévois les durées réelles entre Sarajevo, Mostar et les autres étapes; confirme les horaires locaux." },
      { name: "Bulgarie", flag: "🇧🇬", tip: "Compare Sofia, les villes historiques et le littoral; vérifie les liaisons exactes selon tes dates." },
      { name: "Croatie", flag: "🇭🇷", tip: "Sur l’Adriatique, compare les dates de forte affluence et les transferts avant de fixer ton budget logement." },
      { name: "Danemark", flag: "🇩🇰", tip: "Compare l’adresse avec les transports urbains et régionaux; fais confirmer le prix complet par écrit." },
      { name: "Espagne", flag: "🇪🇸", tip: "Choisis une région plutôt que d’enchaîner les grandes distances; compare le trajet quotidien dans la ville." },
      { name: "Estonie", flag: "🇪🇪", tip: "Pour Tallinn, Tartu ou le littoral, vérifie les transports le soir et le week-end, pas seulement la distance." },
      { name: "Finlande", flag: "🇫🇮", tip: "Décide d’une base adaptée à la saison et calcule les longues distances avant de réserver plusieurs étapes." },
      { name: "France", flag: "🇫🇷", tip: "Distingue bail d’habitation et location de vacances; clarifie charges, dépôt, durée et conditions d’annulation." },
      { name: "Géorgie", flag: "🇬🇪", tip: "Avant une boucle hors Tbilissi, vérifie les conseils par zone et le temps de transfert entre les étapes." },
      { name: "Allemagne", flag: "🇩🇪", tip: "Demande le détail des charges comprises et compare le trajet quotidien depuis le quartier." },
      { name: "Grèce", flag: "🇬🇷", tip: "Pour une île, cale les nuits sur les ferries et vérifie le transfert du port au logement avant paiement." },
      { name: "Hongrie", flag: "🇭🇺", tip: "À Budapest, compare les quartiers avec les lignes de tram et de métro, ainsi que les trajets du soir." },
      { name: "Italie", flag: "🇮🇹", tip: "Choisis une région, puis vérifie les gares et correspondances; les trajets entre régions peuvent changer tout le séjour." },
      { name: "Kazakhstan", flag: "🇰🇿", tip: "Le pays est très étendu : choisis une région comme base et organise les déplacements interurbains avant les nuitées." },
      { name: "Kosovo", flag: "🇽🇰", tip: "Pour un itinéraire transfrontalier, consulte les conseils officiels et confirme les trajets avant d’assembler les nuitées." },
      { name: "Lettonie", flag: "🇱🇻", tip: "À Riga ou sur la côte, vérifie la desserte locale et les horaires hors saison." },
      { name: "Liechtenstein", flag: "🇱🇮", tip: "Regarde les liaisons de bus et de train depuis les villes voisines pour mesurer le vrai temps de trajet." },
      { name: "Lituanie", flag: "🇱🇹", tip: "Choisis entre Vilnius, Kaunas ou la côte; confirme les horaires interurbains et le dernier trajet." },
      { name: "Luxembourg", flag: "🇱🇺", tip: "Si tu loges hors centre, calcule le trajet porte-à-porte et les connexions aux heures de départ et de retour." },
      { name: "Macédoine du Nord", flag: "🇲🇰", tip: "Si tu relies Skopje au lac d’Ohrid, vérifie la durée et les horaires du transfert avant de réserver." },
      { name: "Moldavie", flag: "🇲🇩", tip: "Vérifie les informations officielles et les liaisons actuelles avant de confirmer un séjour éloigné de Chișinău." },
      { name: "Monaco", flag: "🇲🇨", tip: "Compare le logement sur place et dans les communes voisines; additionne transport et budget total avant de choisir." },
      { name: "Monténégro", flag: "🇲🇪", tip: "Côte et montagnes ne se parcourent pas au même rythme; vérifie les accès et horaires entre chaque étape." },
      { name: "Norvège", flag: "🇳🇴", tip: "Planifie une région plutôt que le pays entier; vérifie distances, saison et transport pour les hébergements hors ville." },
      { name: "Pays-Bas", flag: "🇳🇱", tip: "Compare les quartiers par gare, tram ou vélo et vérifie la disponibilité pour les dates choisies." },
      { name: "Pologne", flag: "🇵🇱", tip: "Choisis une ville-base et cale les étapes sur les trains; vérifie les horaires avant de réserver en périphérie." },
      { name: "Portugal", flag: "🇵🇹", tip: "À Lisbonne et Porto, regarde les pentes et les transports; sur la côte, vérifie la desserte hors saison." },
      { name: "Roumanie", flag: "🇷🇴", tip: "Si tu quittes les grandes villes, organise à l’avance le trajet jusqu’au logement et le retour." },
      { name: "Russie", flag: "🇷🇺", tip: "Consulte impérativement les avis officiels et conditions d’entrée avant tout projet; évite les réservations non remboursables sans confirmation." },
      { name: "Saint-Marin", flag: "🇸🇲", tip: "Repère ta ville d’arrivée et le transport jusqu’à l’hébergement; une base dans les environs peut simplifier le trajet." },
      { name: "Serbie", flag: "🇷🇸", tip: "Compare les quartiers de Belgrade avec les transports et horaires; planifie les étapes hors capitale séparément." },
      { name: "Slovaquie", flag: "🇸🇰", tip: "Pour combiner Bratislava et les Tatras, vérifie les horaires et les connexions saisonnières." },
      { name: "Slovénie", flag: "🇸🇮", tip: "Choisis entre Ljubljana, la côte et les Alpes; vérifie comment rejoindre chaque logement sans voiture." },
      { name: "Suède", flag: "🇸🇪", tip: "La saison change la durée du jour et le rythme des trajets; vérifie les horaires avant de loger hors des grandes villes." },
      { name: "Suisse", flag: "🇨🇭", tip: "Compare le budget de transport et la proximité d’une gare avant de choisir ton quartier." },
      { name: "Tchéquie", flag: "🇨🇿", tip: "À Prague, regarde les arrêts de tram et de métro et le trajet de retour le soir, pas seulement le centre historique." },
      { name: "Turquie", flag: "🇹🇷", tip: "Choisis une région de séjour et vérifie le trajet intérieur, les formalités et les conseils officiels par destination." },
      { name: "Ukraine", flag: "🇺🇦", tip: "La situation peut évoluer : consulte les conseils officiels avant tout projet et n’organise aucun déplacement sans recommandations à jour." },
      { name: "Vatican", flag: "🇻🇦", tip: "Prends Rome comme base, puis regarde les distances à pied, les horaires d’accès et les transports autour des visites." },
    ],
  },
  {
    id: "europe-insulaire",
    name: "Europe insulaire",
    icon: "🏝️",
    description: "Pour compléter la carte européenne, pays insulaires inclus.",
    countries: [
      { name: "Chypre", flag: "🇨🇾", tip: "Vérifie le transfert entre aéroport, ville et logement; choisis une base proche des services si tu ne loues pas de voiture." },
      { name: "Irlande", flag: "🇮🇪", tip: "Compare Dublin avec d’autres bases; calcule le trajet quotidien et confirme les conditions du séjour par écrit." },
      { name: "Islande", flag: "🇮🇸", tip: "Les trajets entre régions sont longs; vérifie météo, route et conditions d’annulation avant de prévoir un circuit." },
      { name: "Malte", flag: "🇲🇹", tip: "Regarde l’arrêt de bus et sa fréquence près de l’adresse; les temps de trajet comptent plus que la distance sur la carte." },
      { name: "Royaume-Uni", flag: "🇬🇧", tip: "Vérifie les formalités d’entrée et les conditions du logement; compare les transports selon les horaires prévus." },
    ],
  },
  {
    id: "asie-sud-est",
    name: "Asie du Sud-Est",
    icon: "🌏",
    description: "Archipels, grandes villes et étapes régionales : pense aux transferts.",
    countries: [
      { name: "Brunei", flag: "🇧🇳", tip: "Choisis d’abord ta zone de séjour, puis confirme l’accès quotidien aux transports, commerces et lieux à visiter." },
      { name: "Cambodge", flag: "🇰🇭", tip: "Prévois les transferts entre villes avant de multiplier les réservations; confirme l’adresse d’arrivée avec ton hôte." },
      { name: "Indonésie", flag: "🇮🇩", tip: "Cale vols et ferries avant les nuitées, avec une marge entre les correspondances d’île en île." },
      { name: "Laos", flag: "🇱🇦", tip: "Vérifie la connexion entre gare, ville et logement; ajoute du temps aux trajets hors des grands axes." },
      { name: "Malaisie", flag: "🇲🇾", tip: "Distingue péninsule et Bornéo dans ton parcours; planifie les vols intérieurs et les transferts séparément." },
      { name: "Myanmar", flag: "🇲🇲", tip: "Avant tout projet, consulte les consignes officielles les plus récentes et évite les paiements non remboursables." },
      { name: "Philippines", flag: "🇵🇭", tip: "Pour les îles, vérifie ferries, vols, météo et transfert final avant de bloquer tes nuitées." },
      { name: "Singapour", flag: "🇸🇬", tip: "Compare l’accès au métro, les frais et les règles de réservation; confirme l’adresse et l’heure d’arrivée." },
      { name: "Thaïlande", flag: "🇹🇭", tip: "Choisis une base (ville, côte ou île), puis vérifie les correspondances et la saison avant d’ajouter des étapes." },
      { name: "Timor-Leste", flag: "🇹🇱", tip: "Confirme à l’avance le trajet final et les services proches du logement; vérifie les consignes officielles." },
      { name: "Vietnam", flag: "🇻🇳", tip: "Le pays est long : choisis un axe Nord, Centre ou Sud et garde du temps pour trains, bus et transferts." },
    ],
  },
  {
    id: "asie-est",
    name: "Asie de l’Est · Chine, Japon et Mongolie",
    icon: "🏮",
    description: "Prépare les liaisons, les usages locaux et les outils utiles avant le départ.",
    countries: [
      {
        name: "Chine",
        flag: "🇨🇳",
        tip: "Avant le départ, vérifie les moyens de paiement et de connexion utiles et enregistre l’adresse du logement en caractères chinois.",
        extraSource: { url: "https://www.travelchina.org.cn/en/channel/travel-guide", label: "Guide officiel Travel China" },
      },
      {
        name: "Japon",
        flag: "🇯🇵",
        tip: "Pour une maison d’hôtes ou un minpaku, lis les consignes de voisinage, de bruit et de tri des déchets avant de réserver.",
        extraSource: { url: "https://www.japan.travel/en/guide/homestay-farmstay/", label: "Séjours chez l’habitant · JNTO" },
      },
      {
        name: "Mongolie",
        flag: "🇲🇳",
        tip: "Choisis ta région avant le logement : demande qui organise les transferts et vérifie les distances et la saison.",
        extraSource: { url: "https://www.gomongolia.gov.mn/know-before-you-go/", label: "Préparer son voyage · Go Mongolia" },
      },
    ],
  },
  {
    id: "asie-sud",
    name: "Asie du Sud · Inde",
    icon: "🪷",
    description: "Les grandes villes et régions demandent de planifier le trajet de bout en bout.",
    countries: [
      {
        name: "Inde",
        flag: "🇮🇳",
        tip: "Prépare le trajet porte-à-porte, surtout à l’arrivée; confirme l’adresse exacte, le transfert et les services proches.",
        extraSource: { url: "https://tourism.gov.in/", label: "Ministère du Tourisme indien" },
      },
    ],
  },
];

const elements = {
  list: document.querySelector("#listing-list"),
  detail: document.querySelector("#detail-content"),
  search: document.querySelector("#search-input"),
  modal: document.querySelector("#listing-modal"),
  technicalModal: document.querySelector("#technical-modal"),
  confirmModal: document.querySelector("#confirm-modal"),
  confirmTitle: document.querySelector("#confirm-title"),
  confirmMessage: document.querySelector("#confirm-message"),
  confirmCancel: document.querySelector("#confirm-cancel"),
  confirmAccept: document.querySelector("#confirm-accept"),
  themeToggle: document.querySelector("#theme-toggle"),
  themeStatus: document.querySelector("#theme-status"),
  backToTop: document.querySelector("#back-to-top"),
  worldClockGrid: document.querySelector("#world-clock-grid"),
  worldClockForm: document.querySelector("#world-clock-form"),
  worldClockAddToggle: document.querySelector("#world-clock-add-toggle"),
  worldClockCancel: document.querySelector("#world-clock-cancel"),
  worldClockStatus: document.querySelector("#world-clock-status"),
  worldClockCity: document.querySelector("#world-clock-city"),
  worldClockCountry: document.querySelector("#world-clock-country"),
  worldClockCitySuggestions: document.querySelector("#world-clock-city-suggestions"),
  worldClockCountries: document.querySelector("#world-clock-countries"),
  filterMenuButton: document.querySelector("#filter-menu-button"),
  filterRow: document.querySelector("#listing-filter-options"),
  sortMenuButton: document.querySelector("#sort-button"),
  sortMenu: document.querySelector("#sort-options"),
  form: document.querySelector("#listing-form"),
  addressSuggestions: document.querySelector("#address-suggestions"),
  addressStatus: document.querySelector("#address-status"),
  imageFile: document.querySelector("#image-file"),
  addPhotoLinkButton: document.querySelector("#add-photo-link-button"),
  photoStatus: document.querySelector("#photo-status"),
  clearGalleryButton: document.querySelector("#clear-gallery-button"),
  photoEditorGallery: document.querySelector("#photo-editor-gallery"),
  photoHoverPreview: document.querySelector("#photo-hover-preview"),
  photoHoverImage: document.querySelector("#photo-hover-image"),
  photoHoverCaption: document.querySelector("#photo-hover-caption"),
  photoLightbox: document.querySelector("#photo-lightbox"),
  photoLightboxClose: document.querySelector("#photo-lightbox-close"),
  photoLightboxStage: document.querySelector("#photo-lightbox-stage"),
  photoLightboxPrevious: document.querySelector("#photo-lightbox-previous"),
  photoLightboxNext: document.querySelector("#photo-lightbox-next"),
  photoLightboxImage: document.querySelector("#photo-lightbox-image"),
  photoLightboxCaption: document.querySelector("#photo-lightbox-caption"),
  error: document.querySelector("#form-error"),
  saveButton: document.querySelector("#save-listing-button"),
  globeLoading: document.querySelector("#map-loading"),
  tooltip: document.querySelector("#map-tooltip"),
  globeViz: document.querySelector("#globeViz"),
  flatMapSurface: document.querySelector("#flat-map-surface"),
  streetMapSurface: document.querySelector("#street-map-surface"),
  streetMapModeButton: document.querySelector('[data-map-mode="street"]'),
  flatMapCountries: document.querySelector("#flat-map-countries"),
  flatMapMarkers: document.querySelector("#flat-map-markers"),
  mapZoomIn: document.querySelector('[data-map-zoom="in"]'),
  mapZoomOut: document.querySelector('[data-map-zoom="out"]'),
  globeRotationButton: document.querySelector("#globe-rotation-button"),
  targetDate: document.querySelector("#target-date"),
  countdownMessage: document.querySelector("#countdown-message"),
  countdownMonths: document.querySelector("#countdown-months"),
  countdownWeeks: document.querySelector("#countdown-weeks"),
  countdownDays: document.querySelector("#countdown-days"),
  countdownLiveDays: document.querySelector("#countdown-live-days"),
  countdownLiveHours: document.querySelector("#countdown-live-hours"),
  countdownLiveMinutes: document.querySelector("#countdown-live-minutes"),
  countdownLiveSeconds: document.querySelector("#countdown-live-seconds"),
  countdownSecondRing: document.querySelector("#countdown-second-ring"),
  eventTimeline: document.querySelector("#event-timeline"),
  eventTimelineToggle: document.querySelector("#event-list-toggle"),
  eventForm: document.querySelector("#event-form"),
  eventListing: document.querySelector("#event-listing"),
  calendarError: document.querySelector("#calendar-error"),
  checklist: document.querySelector("#checklist"),
  checklistToggle: document.querySelector("#task-list-toggle"),
  checklistProgress: document.querySelector("#checklist-progress"),
  checklistProgressFill: document.querySelector("#checklist-progress-fill"),
  checklistProgressTrack: document.querySelector("#checklist-progress-track"),
  checklistEncouragement: document.querySelector("#checklist-encouragement"),
  taskForm: document.querySelector("#task-form"),
  calendarExportButton: document.querySelector("#calendar-export-button"),
  calendarShareMenu: document.querySelector("#calendar-share-menu"),
  googleCalendarTarget: document.querySelector("#google-calendar-target"),
  shareListingSelector: document.querySelector("#share-listing-selector"),
  shareIncludeAddress: document.querySelector("#share-include-address"),
  calendarShareStatus: document.querySelector("#calendar-share-status"),
  shareCardModal: document.querySelector("#share-card-modal"),
  shareCardPreview: document.querySelector("#share-card-preview"),
  shareCardStatus: document.querySelector("#share-card-status"),
  shareCardClose: document.querySelector("#close-share-card"),
  shareCardDownload: document.querySelector("#download-share-card"),
  shareCardSend: document.querySelector("#send-share-card"),
  shareCardWhatsApp: document.querySelector("#share-card-whatsapp"),
  shareCardFacebook: document.querySelector("#share-card-facebook"),
  shareCardInstagram: document.querySelector("#share-card-instagram"),
  resourceGrid: document.querySelector("#resource-grid"),
  resourceFilters: document.querySelector("#resource-filters"),
  resourceTrackingStatus: document.querySelector("#resource-tracking-status"),
  accountModal: document.querySelector("#account-modal"),
  accountViewPanels: document.querySelectorAll("[data-account-view-panel]"),
  accountAuthPanel: document.querySelector("#account-auth-panel"),
  accountSecurityControls: document.querySelector("#account-security-controls"),
  accountSecurityEmail: document.querySelector("#account-security-email"),
  accountSecurityStatus: document.querySelector("#account-security-status"),
  accountCacheGate: document.querySelector("#account-cache-gate"),
  accountCacheMessage: document.querySelector("#account-cache-message"),
  accountCacheLogin: document.querySelector("#account-cache-login"),
  accountForm: document.querySelector("#account-form"),
  accountEmail: document.querySelector("#account-email"),
  accountPasswordLabel: document.querySelector("#account-password-label"),
  accountPassword: document.querySelector("#account-password"),
  accountPasswordConfirmWrap: document.querySelector("#account-password-confirm-wrap"),
  accountPasswordConfirm: document.querySelector("#account-password-confirm"),
  accountRecoveryWrap: document.querySelector("#account-recovery-wrap"),
  accountRecoveryCode: document.querySelector("#account-recovery-code"),
  accountTurnstile: document.querySelector("#account-turnstile"),
  accountFormNote: document.querySelector("#account-form-note"),
  accountError: document.querySelector("#account-error"),
  accountStatus: document.querySelector("#account-status"),
  accountSubmit: document.querySelector("#account-submit"),
  accountLogout: document.querySelector("#account-logout"),
  accountRecoveryCard: document.querySelector("#account-recovery-code-card"),
  accountRecoveryCodeValue: document.querySelector("#account-recovery-code-value"),
  accountCopyRecovery: document.querySelector("#account-copy-recovery"),
  accountPasswordChangeForm: document.querySelector("#account-password-change-form"),
  accountCurrentPassword: document.querySelector("#account-current-password"),
  accountNewPassword: document.querySelector("#account-new-password"),
  accountNewPasswordConfirm: document.querySelector("#account-new-password-confirm"),
  accountRecoveryRotateForm: document.querySelector("#account-recovery-rotate-form"),
  accountRecoveryPassword: document.querySelector("#account-recovery-password"),
  accountSessionsList: document.querySelector("#account-sessions-list"),
  accountRevokeOtherSessions: document.querySelector("#account-revoke-other-sessions"),
  accountDeleteForm: document.querySelector("#account-delete-form"),
  accountDeletePassword: document.querySelector("#account-delete-password"),
  accountDeleteConfirmation: document.querySelector("#account-delete-confirmation"),
  travelCountrySearch: document.querySelector("#travel-country-search"),
  travelCountryCount: document.querySelector("#travel-country-count"),
  travelCountryRegions: document.querySelector("#travel-country-regions"),
  profileButton: document.querySelector("#profile-button"),
  profileButtonAvatar: document.querySelector("#profile-button-avatar"),
  profileButtonLabel: document.querySelector("#profile-button-label"),
  profileForm: document.querySelector("#profile-form"),
  profileStorageNote: document.querySelector("#profile-storage-note"),
  profileTemplates: document.querySelector("#profile-template-list"),
  profileAddTemplate: document.querySelector("#add-profile-template"),
  profileStatus: document.querySelector("#profile-status"),
  profileAvatarPreview: document.querySelector("#profile-avatar-preview"),
  profileAvatarChoices: document.querySelector("#profile-avatar-choices"),
  profileAvatarFile: document.querySelector("#profile-avatar-file"),
  profileAvatarStatus: document.querySelector("#profile-avatar-status"),
  profileIdFile: document.querySelector("#profile-id-file"),
  profileVaultPassphrase: document.querySelector("#profile-vault-passphrase"),
  profileVaultConfirm: document.querySelector("#profile-vault-confirm"),
  saveProfileId: document.querySelector("#save-profile-id"),
  downloadProfileId: document.querySelector("#download-profile-id"),
  deleteProfileId: document.querySelector("#delete-profile-id"),
  profileIdStatus: document.querySelector("#profile-id-status"),
};

let listings = readListings();
let calendar = readCalendar();
let profile = readProfile();
let trackedResources = readResourceTracking();
let accountSession = null;
let accountRevision = null;
let accountTurnstileWidgetId = null;
let accountTurnstileSitekey = "";
let accountTurnstileLoadPromise = null;
let accountSyncTimer = 0;
let accountSyncInProgress = false;
let accountSyncQueued = false;
let applyingAccountSnapshot = false;
let accountMode = "login";
let accountView = "profile";
let accountTrigger = null;
try {
  if (localStorage.getItem(ACCOUNT_USER_KEY)) document.body.classList.add("account-cache-checking");
} catch {
  document.body.classList.remove("account-cache-checking");
}
let profileDraftAvatar = null;
let activeResourceFilter = "all";
let activeFilter = "all";
let activeRegion = "all";
let activeMapMode = "globe";
let globeRotationPaused = false;
let tooltipHideTimer = 0;
let flatMapScale = 1;
let flatMapOffsetX = 0;
let flatMapOffsetY = 0;
let flatMapGesture = null;
const flatMapPointers = new Map();
let selectedId = null;
let sortNewestFirst = true;
let globe;
let streetMap;
let streetMapMarkers;
let countries = [];
let geocodeInProgress = false;
let lastGeocodeAt = 0;
let addressLookupTimer = 0;
let addressLookupToken = 0;
let addressSearchResults = [];
let selectedGeocode = null;
let selectedGeocodeAddress = "";
let previousCountdownParts = null;
let technicalModalTrigger = null;
let editingListingId = null;
let editorPhotos = [];
let photoLightboxTrigger = null;
let lightboxPhotos = [];
let lightboxPhotoIndex = 0;
let lightboxPhotoTitle = "";
let photoImportToken = 0;
let photoImportInProgress = false;
let worldClocks = readWorldClocks();
let lastWorldClockWeatherRefresh = 0;
let worldClockWeatherRefreshPromise = null;
let worldClockSearchTimer = 0;
let worldClockSearchController = null;
let worldClockSearchToken = 0;
let worldClockSearchResults = [];
let selectedWorldClockLocation = null;
let confirmResolver = null;
let confirmTrigger = null;
let lastRoadmapDate = "";
let shareListingId = "";
let shareCardBlob = null;
let shareCardPreviewUrl = "";
let calendarEventsExpanded = false;
let preparationTasksExpanded = false;

function readListings() {
  try {
    const stored = JSON.parse(readStoredValue(STORAGE_KEY, LEGACY_STORAGE_KEYS.listings) || "[]");
    return Array.isArray(stored) ? stored.filter(isValidListing) : [];
  } catch {
    return [];
  }
}

function defaultProfile() {
  return {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    socialLink: "",
    avatar: { kind: "preset", value: "🌸" },
    templates: DEFAULT_PROFILE_TEMPLATES.map((template) => ({ ...template })),
  };
}

function readProfile() {
  try {
    const stored = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || "null");
    const initial = defaultProfile();
    if (!stored || typeof stored !== "object") return initial;
    const templates = Array.isArray(stored.templates)
      ? stored.templates.filter((template) => (
        template && typeof template.id === "string" && typeof template.name === "string"
        && typeof template.body === "string" && template.name.trim() && template.body.trim()
      )).slice(0, 20).map((template) => ({
        id: template.id.slice(0, 80),
        name: template.name.slice(0, 60),
        body: template.body.slice(0, 3000),
      }))
      : initial.templates;
    const avatar = stored.avatar?.kind === "image"
      && typeof stored.avatar.value === "string"
      && stored.avatar.value.startsWith("data:image/")
      && stored.avatar.value.length <= 250_000
      ? { kind: "image", value: stored.avatar.value }
      : PROFILE_PRESET_AVATARS.includes(stored.avatar?.value)
        ? { kind: "preset", value: stored.avatar.value }
        : initial.avatar;
    return {
      firstName: typeof stored.firstName === "string" ? stored.firstName.slice(0, 60) : initial.firstName,
      lastName: typeof stored.lastName === "string" ? stored.lastName.slice(0, 80) : "",
      email: typeof stored.email === "string" ? stored.email.slice(0, 160) : "",
      phone: typeof stored.phone === "string" ? stored.phone.slice(0, 40) : "",
      socialLink: typeof stored.socialLink === "string" ? stored.socialLink.slice(0, 300) : "",
      avatar,
      templates: templates.length ? templates : initial.templates,
    };
  } catch {
    return defaultProfile();
  }
}

function saveProfile() {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    scheduleAccountSync();
    return true;
  } catch {
    elements.profileStatus.textContent = "Ton espace n’a pas pu être enregistré. Réduis la taille de ta photo ou libère un peu de place dans le navigateur.";
    return false;
  }
}

function markAccountCacheVerified() {
  document.body.classList.remove("account-cache-checking");
}

function markAccountCacheLocked(message) {
  document.body.classList.add("account-cache-checking");
  elements.accountCacheMessage.textContent = message;
}

function hasLocalAccountData() {
  const defaultCalendarTasks = DEFAULT_TASKS.length;
  const hasCustomProfile = Boolean(profile.firstName || profile.lastName || profile.email || profile.phone || profile.socialLink)
    || profile.avatar.kind !== "preset" || profile.avatar.value !== PROFILE_PRESET_AVATARS[0]
    || JSON.stringify(profile.templates) !== JSON.stringify(DEFAULT_PROFILE_TEMPLATES);
  const hasSavedPreferences = [
    COLOR_THEME_KEY, FONT_THEME_KEY,
    LEGACY_STORAGE_KEYS.colorTheme, LEGACY_STORAGE_KEYS.fontTheme,
  ].some((key) => localStorage.getItem(key) !== null);
  return listings.length > 0
    || calendar.events.length > 0
    || calendar.tasks.length !== defaultCalendarTasks
    || calendar.tasks.some((task) => task.done || !task.starter)
    || trackedResources.length > 0
    || hasCustomProfile
    || hasSavedPreferences;
}

function clearLocalAccountData() {
  [
    STORAGE_KEY, CALENDAR_STORAGE_KEY, PROFILE_STORAGE_KEY, RESOURCE_TRACKING_KEY,
    COLOR_THEME_KEY, FONT_THEME_KEY,
    ACCOUNT_USER_KEY, ACCOUNT_REVISION_KEY, ACCOUNT_PENDING_KEY,
    LEGACY_STORAGE_KEYS.listings, LEGACY_STORAGE_KEYS.calendar,
    LEGACY_STORAGE_KEYS.colorTheme, LEGACY_STORAGE_KEYS.fontTheme,
  ].forEach((key) => localStorage.removeItem(key));
}

function setAccountSnapshotLocally(data, userId, revision) {
  const values = new Map([
    [STORAGE_KEY, JSON.stringify(data.listings)],
    [CALENDAR_STORAGE_KEY, JSON.stringify(data.calendar)],
    [PROFILE_STORAGE_KEY, JSON.stringify(data.profile)],
    [RESOURCE_TRACKING_KEY, JSON.stringify(data.trackedResources)],
    [COLOR_THEME_KEY, data.colorTheme],
    [FONT_THEME_KEY, data.fontTheme],
    [ACCOUNT_USER_KEY, userId],
    [ACCOUNT_REVISION_KEY, revision || ""],
    [ACCOUNT_PENDING_KEY, ""],
  ]);
  const previous = new Map([...values.keys()].map((key) => [key, localStorage.getItem(key)]));
  try {
    values.forEach((value, key) => localStorage.setItem(key, value));
  } catch {
    previous.forEach((value, key) => {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    });
    throw new Error("Le navigateur n’a pas assez d’espace pour charger le carnet synchronisé.");
  }
  applyingAccountSnapshot = true;
  try {
    listings = readListings();
    calendar = readCalendar();
    profile = readProfile();
    trackedResources = readResourceTracking();
    document.body.dataset.fontTheme = data.fontTheme;
    document.querySelectorAll("[data-font-theme]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.fontTheme === data.fontTheme));
    });
    applyColorTheme(data.colorTheme);
    updateHeaderAvatar();
    renderHousingResources(activeResourceFilter);
    renderAll();
    renderCalendar();
  } finally {
    applyingAccountSnapshot = false;
  }
}

function captureAccountData() {
  return {
    listings,
    calendar,
    profile,
    trackedResources,
    colorTheme: document.body.dataset.theme === "light" ? "light" : "dark",
    fontTheme: FONT_THEMES.includes(document.body.dataset.fontTheme) ? document.body.dataset.fontTheme : "tender",
  };
}

async function accountApi(path, { method = "GET", data = null } = {}) {
  const response = await fetch(path, {
    method,
    credentials: "same-origin",
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined,
  });
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("Le service de compte n’est pas disponible sur cet aperçu.");
  }
  if (!response.ok) throw new Error(result.error || "La demande n’a pas abouti. Réessaie.");
  return result;
}

function updateAccountButton() {
  elements.profileButtonLabel.textContent = "Mon compte";
  if (accountSession) {
    elements.profileButton.setAttribute("aria-label", `Mon compte synchronisé : ${accountSession.email}`);
    elements.profileButton.dataset.signedIn = "true";
    elements.profileStorageNote.textContent = "Tes coordonnées et modèles sont liés à ton compte et synchronisés entre tes appareils.";
  } else {
    elements.profileButton.setAttribute("aria-label", "Mon compte et mon profil");
    delete elements.profileButton.dataset.signedIn;
    elements.profileStorageNote.textContent = "Facultatives; en mode local, elles restent dans ce navigateur. Connecte-toi pour les synchroniser.";
  }
}

function updateAccountMode(mode) {
  accountMode = ["login", "register", "recover"].includes(mode) ? mode : "login";
  resetPasswordVisibility(elements.accountAuthPanel);
  elements.accountModal.querySelectorAll("[data-account-mode]").forEach((tab) => {
    const selected = tab.dataset.accountMode === accountMode;
    tab.setAttribute("aria-selected", String(selected));
  });
  const isRegister = accountMode === "register";
  const isRecover = accountMode === "recover";
  elements.accountPasswordLabel.firstChild.textContent = isRecover ? "Nouveau mot de passe" : "Mot de passe";
  elements.accountPassword.autocomplete = accountMode === "login" ? "current-password" : "new-password";
  elements.accountPasswordConfirmWrap.hidden = !isRegister && !isRecover;
  elements.accountPasswordConfirm.required = isRegister || isRecover;
  elements.accountRecoveryWrap.hidden = !isRecover;
  elements.accountRecoveryCode.required = isRecover;
  elements.accountTurnstile.hidden = !isRegister;
  elements.accountSubmit.textContent = isRegister ? "Créer mon compte" : isRecover ? "Réinitialiser le mot de passe" : "Se connecter";
  elements.accountFormNote.textContent = isRegister
    ? "Au moins 12 caractères. Un code de secours s’affichera une seule fois après la création."
    : isRecover
      ? "Le code de secours généré lors de l’inscription permet de choisir un nouveau mot de passe."
      : "Tes données restent locales tant que tu ne te connectes pas à un compte.";
  elements.accountError.textContent = "";
  elements.accountError.classList.remove("visible");
  elements.accountRecoveryCard.hidden = true;
  if (isRegister) void setupAccountTurnstile();
  else removeAccountTurnstile();
}

function resetPasswordVisibility(container) {
  container.querySelectorAll("[data-password-toggle]").forEach((button) => {
    const input = document.getElementById(button.getAttribute("aria-controls"));
    if (!(input instanceof HTMLInputElement)) return;
    input.type = "password";
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", "Afficher le mot de passe");
  });
}

function setAccountView(view) {
  accountView = ["profile", "security"].includes(view) ? view : "profile";
  elements.accountModal.querySelectorAll("[data-account-view]").forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.dataset.accountView === accountView));
  });
  elements.accountViewPanels.forEach((panel) => {
    panel.hidden = panel.dataset.accountViewPanel !== accountView;
  });
  if (accountView === "security" && accountSession) void loadAccountSessions();
}

function updateAccountWorkspaceState() {
  const signedIn = Boolean(accountSession);
  elements.accountAuthPanel.hidden = signedIn;
  elements.accountForm.hidden = signedIn;
  elements.accountSecurityControls.hidden = !signedIn;
  elements.accountSecurityEmail.textContent = signedIn
    ? `Adresse d’identification : ${accountSession.email} · non modifiable pour le moment.`
    : "";
}

function setAccountStatus(message) {
  if (accountSession) elements.accountSecurityStatus.textContent = message;
  else elements.accountStatus.textContent = message;
}

function populateProfileForm() {
  profileDraftAvatar = { ...profile.avatar };
  elements.profileForm.elements.firstName.value = profile.firstName;
  elements.profileForm.elements.lastName.value = profile.lastName;
  elements.profileForm.elements.email.value = profile.email;
  elements.profileForm.elements.phone.value = profile.phone;
  elements.profileForm.elements.socialLink.value = profile.socialLink;
  elements.profileStatus.textContent = "";
  elements.profileAvatarStatus.textContent = "";
  renderProfileAvatarChoices();
  renderProfileTemplates();
  refreshIdentityDocumentStatus();
}

function openAccountWorkspace(view = "profile") {
  accountTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  elements.accountError.textContent = "";
  elements.accountError.classList.remove("visible");
  elements.accountStatus.textContent = "";
  elements.accountSecurityStatus.textContent = "";
  elements.accountRecoveryCard.hidden = true;
  elements.profileIdFile.value = "";
  elements.profileVaultPassphrase.value = "";
  elements.profileVaultConfirm.value = "";
  populateProfileForm();
  if (!accountSession) {
    updateAccountMode("login");
  } else removeAccountTurnstile();
  updateAccountWorkspaceState();
  setAccountView(view);
  elements.accountModal.classList.add("open");
  elements.accountModal.setAttribute("aria-hidden", "false");
  window.setTimeout(() => elements.accountModal.querySelector("[data-close-account]").focus(), 0);
}

function closeAccountWorkspace() {
  elements.accountModal.classList.remove("open");
  elements.accountModal.setAttribute("aria-hidden", "true");
  removeAccountTurnstile();
  elements.accountPassword.value = "";
  elements.accountPasswordConfirm.value = "";
  elements.accountCurrentPassword.value = "";
  elements.accountNewPassword.value = "";
  elements.accountNewPasswordConfirm.value = "";
  elements.accountRecoveryPassword.value = "";
  elements.accountDeletePassword.value = "";
  elements.accountDeleteConfirmation.value = "";
  elements.accountRecoveryCode.value = "";
  elements.accountRecoveryCodeValue.textContent = "";
  elements.accountRecoveryCard.hidden = true;
  elements.profileVaultPassphrase.value = "";
  elements.profileVaultConfirm.value = "";
  resetPasswordVisibility(elements.accountModal);
  profileDraftAvatar = null;
  if (accountTrigger?.isConnected) accountTrigger.focus();
  accountTrigger = null;
}

function setAccountError(message) {
  elements.accountError.textContent = message;
  elements.accountError.classList.toggle("visible", Boolean(message));
}

async function setupAccountTurnstile() {
  setAccountError("");
  try {
    const config = await accountApi("/api/config");
    if (!config.registrationEnabled || !config.sitekey) {
      setAccountError("L’inscription synchronisée n’est pas encore configurée sur cet aperçu.");
      return;
    }
    accountTurnstileSitekey = config.sitekey;
    await loadTurnstileApi();
    if (accountMode !== "register") return;
    removeAccountTurnstile();
    elements.accountTurnstile.hidden = false;
    accountTurnstileWidgetId = window.turnstile.render(elements.accountTurnstile, {
      sitekey: accountTurnstileSitekey,
      action: "signup",
      theme: document.body.dataset.theme === "dark" ? "dark" : "light",
      "error-callback": () => setAccountError("La vérification n’a pas pu démarrer. Réessaie."),
    });
  } catch (error) {
    accountTurnstileLoadPromise = null;
    setAccountError(error instanceof Error ? error.message : "La vérification anti-robot n’a pas pu démarrer.");
  }
}

function loadTurnstileApi() {
  if (window.turnstile) return Promise.resolve();
  if (accountTurnstileLoadPromise) return accountTurnstileLoadPromise;
  accountTurnstileLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => window.turnstile ? resolve() : reject(new Error("Le service de vérification est indisponible."));
    script.onerror = () => reject(new Error("Impossible de charger la vérification anti-robot."));
    document.head.append(script);
  });
  return accountTurnstileLoadPromise;
}

function removeAccountTurnstile() {
  if (accountTurnstileWidgetId !== null && window.turnstile) {
    window.turnstile.remove(accountTurnstileWidgetId);
  }
  accountTurnstileWidgetId = null;
  elements.accountTurnstile.replaceChildren();
  elements.accountTurnstile.hidden = true;
}

async function syncAccountSnapshot(data = captureAccountData(), baseRevision = accountRevision) {
  if (!accountSession) throw new Error("Connecte-toi avant de synchroniser le carnet.");
  const result = await accountApi("/api/sync", { method: "PUT", data: { baseRevision, data } });
  accountRevision = result.revision;
  localStorage.setItem(ACCOUNT_USER_KEY, accountSession.id);
  localStorage.setItem(ACCOUNT_REVISION_KEY, accountRevision);
  localStorage.removeItem(ACCOUNT_PENDING_KEY);
}

function scheduleAccountSync() {
  if (!accountSession || applyingAccountSnapshot) return;
  try {
    localStorage.setItem(ACCOUNT_PENDING_KEY, "1");
  } catch {
    setAccountStatus("Le navigateur n’a pas pu noter les changements à synchroniser.");
    return;
  }
  window.clearTimeout(accountSyncTimer);
  accountSyncTimer = window.setTimeout(() => void flushAccountSync(), 900);
}

async function flushAccountSync() {
  if (!accountSession || applyingAccountSnapshot) return false;
  if (accountSyncInProgress) {
    accountSyncQueued = true;
    return false;
  }
  accountSyncInProgress = true;
  setAccountStatus("Synchronisation de ton carnet…");
  try {
    await syncAccountSnapshot();
    setAccountStatus("Ton carnet est synchronisé.");
    return true;
  } catch (error) {
    setAccountStatus(error instanceof Error ? error.message : "La synchronisation a échoué. Tes changements restent enregistrés sur cet appareil.");
    return false;
  } finally {
    accountSyncInProgress = false;
    if (accountSyncQueued) {
      accountSyncQueued = false;
      scheduleAccountSync();
    }
  }
}

async function loadAccountSnapshot(user) {
  const result = await accountApi("/api/sync");
  const localUserId = localStorage.getItem(ACCOUNT_USER_KEY);
  const hasPendingLocalChanges = localStorage.getItem(ACCOUNT_PENDING_KEY) === "1";
  const localRevision = localStorage.getItem(ACCOUNT_REVISION_KEY) || null;
  if (localUserId === user.id && hasPendingLocalChanges) {
    if (result.revision !== localRevision) {
      const keepLocal = window.confirm(
        "Un autre appareil a modifié ce carnet. OK remplace sa version par les changements de cet appareil; Annuler recharge la version synchronisée.",
      );
      if (keepLocal) {
        accountRevision = result.revision;
        await syncAccountSnapshot(captureAccountData(), result.revision);
      } else if (result.data) {
        setAccountSnapshotLocally(result.data, user.id, result.revision);
        accountRevision = result.revision;
      }
    } else {
      accountRevision = localRevision;
      await syncAccountSnapshot(captureAccountData(), localRevision);
    }
    markAccountCacheVerified();
    return;
  }
  if (localUserId && localUserId !== user.id && hasLocalAccountData()) {
    const importLocal = window.confirm(result.data
      ? "Ce navigateur contient le carnet d’un autre compte. OK remplace le carnet du compte actuel par celui-ci; Annuler charge le carnet actuel dans ce navigateur."
      : "Ce navigateur contient le carnet d’un autre compte. OK le transfère dans ce compte; Annuler efface cette copie locale et ouvre un carnet vide.");
    if (importLocal) {
      accountRevision = result.revision;
      await syncAccountSnapshot(captureAccountData(), result.revision);
      markAccountCacheVerified();
      return;
    }
    if (result.data) {
      setAccountSnapshotLocally(result.data, user.id, result.revision);
      accountRevision = result.revision;
      markAccountCacheVerified();
      return;
    }
    clearLocalAccountData();
    location.reload();
    return;
  }
  if (result.data) {
    setAccountSnapshotLocally(result.data, user.id, result.revision);
    accountRevision = result.revision;
    markAccountCacheVerified();
    return;
  }
  accountRevision = null;
  await syncAccountSnapshot(captureAccountData(), null);
  markAccountCacheVerified();
}

async function completeAccountLogin(user) {
  accountSession = user;
  updateAccountButton();
  await loadAccountSnapshot(user);
  updateAccountWorkspaceState();
  elements.accountSecurityStatus.textContent = "Ton carnet est synchronisé.";
  await loadAccountSessions();
}

async function handleAccountFormSubmit(event) {
  event.preventDefault();
  setAccountError("");
  elements.accountSubmit.disabled = true;
  const email = elements.accountEmail.value.trim();
  const password = elements.accountPassword.value;
  try {
    if (accountMode === "register" || accountMode === "recover") {
      if (password !== elements.accountPasswordConfirm.value) throw new Error("Les deux mots de passe ne correspondent pas.");
      if (new TextEncoder().encode(password).byteLength < 12) throw new Error("Choisis un mot de passe d’au moins 12 caractères.");
    }
    if (accountMode === "login") {
      const result = await accountApi("/api/auth/login", { method: "POST", data: { email, password } });
      await completeAccountLogin(result.user);
      elements.accountPassword.value = "";
      resetPasswordVisibility(elements.accountAuthPanel);
      setAccountView("profile");
      return;
    }
    if (accountMode === "register") {
      if (accountTurnstileWidgetId === null || !window.turnstile) throw new Error("La vérification anti-robot n’est pas prête.");
      const turnstileToken = window.turnstile.getResponse(accountTurnstileWidgetId);
      if (!turnstileToken) throw new Error("Valide le contrôle anti-robot avant de créer ton compte.");
      const result = await accountApi("/api/auth/register", {
        method: "POST",
        data: { email, password, turnstileToken, data: captureAccountData() },
      });
      accountSession = result.user;
      accountRevision = result.revision;
      localStorage.setItem(ACCOUNT_USER_KEY, accountSession.id);
      localStorage.setItem(ACCOUNT_REVISION_KEY, accountRevision || "");
      updateAccountButton();
      updateAccountWorkspaceState();
      elements.accountRecoveryCodeValue.textContent = result.recoveryCode;
      elements.accountRecoveryCard.hidden = false;
      elements.accountSecurityStatus.textContent = "Compte créé et carnet synchronisé.";
      elements.accountPassword.value = "";
      elements.accountPasswordConfirm.value = "";
      resetPasswordVisibility(elements.accountAuthPanel);
      setAccountView("security");
      removeAccountTurnstile();
      return;
    }
    const result = await accountApi("/api/auth/recover", {
      method: "POST",
      data: { email, recoveryCode: elements.accountRecoveryCode.value.trim(), password },
    });
    elements.accountStatus.textContent = "Mot de passe réinitialisé. Garde le nouveau code de secours, puis connecte-toi.";
    updateAccountMode("login");
    elements.accountPassword.value = "";
    elements.accountPasswordConfirm.value = "";
    elements.accountRecoveryCodeValue.textContent = result.recoveryCode;
    elements.accountRecoveryCard.hidden = false;
  } catch (error) {
    setAccountError(error instanceof Error ? error.message : "La demande n’a pas abouti. Réessaie.");
    if (accountMode === "register" && accountTurnstileWidgetId !== null && window.turnstile) {
      window.turnstile.reset(accountTurnstileWidgetId);
    }
  } finally {
    elements.accountSubmit.disabled = false;
  }
}

function formatAccountSessionDate(timestamp) {
  const date = new Date(Number(timestamp));
  return Number.isNaN(date.getTime())
    ? "Date indisponible"
    : new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

async function loadAccountSessions() {
  if (!accountSession) return;
  elements.accountSessionsList.innerHTML = '<p class="account-session-empty">Chargement des sessions…</p>';
  try {
    const { sessions } = await accountApi("/api/auth/sessions");
    elements.accountSessionsList.innerHTML = sessions.length
      ? sessions.map((session) => `
        <article class="account-session-item">
          <div class="account-session-copy">
            <strong>${session.current ? "Cet appareil · session actuelle" : "Autre session"}</strong>
            <span>Ouverte le ${safeText(formatAccountSessionDate(session.createdAt))} · expire le ${safeText(formatAccountSessionDate(session.expiresAt))}</span>
          </div>
          ${session.current
            ? '<span class="account-session-current">En cours</span>'
            : `<button type="button" class="secondary-button account-session-revoke" data-revoke-session="${safeText(session.id)}">Révoquer</button>`}
        </article>
      `).join("")
      : '<p class="account-session-empty">Aucune session active.</p>';
  } catch (error) {
    elements.accountSessionsList.replaceChildren();
    elements.accountSecurityStatus.textContent = error instanceof Error ? error.message : "Les sessions n’ont pas pu être chargées.";
  }
}

async function handlePasswordChange(event) {
  event.preventDefault();
  const newPassword = elements.accountNewPassword.value;
  if (newPassword !== elements.accountNewPasswordConfirm.value) {
    elements.accountSecurityStatus.textContent = "Les deux nouveaux mots de passe ne correspondent pas.";
    return;
  }
  const submit = event.currentTarget.querySelector('button[type="submit"]');
  submit.disabled = true;
  try {
    await accountApi("/api/auth/change-password", {
      method: "POST",
      data: {
        currentPassword: elements.accountCurrentPassword.value,
        newPassword,
        confirmation: elements.accountNewPasswordConfirm.value,
      },
    });
    elements.accountPasswordChangeForm.reset();
    resetPasswordVisibility(elements.accountPasswordChangeForm);
    elements.accountSecurityStatus.textContent = "Mot de passe mis à jour. Les autres sessions ont été fermées.";
    await loadAccountSessions();
  } catch (error) {
    elements.accountSecurityStatus.textContent = error instanceof Error ? error.message : "Le mot de passe n’a pas pu être modifié.";
  } finally {
    submit.disabled = false;
  }
}

async function handleRecoveryCodeRotation(event) {
  event.preventDefault();
  const submit = event.currentTarget.querySelector('button[type="submit"]');
  submit.disabled = true;
  try {
    const result = await accountApi("/api/auth/recovery/rotate", {
      method: "POST",
      data: { password: elements.accountRecoveryPassword.value },
    });
    elements.accountRecoveryRotateForm.reset();
    resetPasswordVisibility(elements.accountRecoveryRotateForm);
    elements.accountRecoveryCodeValue.textContent = result.recoveryCode;
    elements.accountRecoveryCard.hidden = false;
    elements.accountSecurityStatus.textContent = "Nouveau code de secours créé. Conserve-le maintenant : il ne sera plus affiché.";
  } catch (error) {
    elements.accountSecurityStatus.textContent = error instanceof Error ? error.message : "Le code de secours n’a pas pu être renouvelé.";
  } finally {
    submit.disabled = false;
  }
}

async function handleAccountSessionListClick(event) {
  const button = event.target.closest("[data-revoke-session]");
  if (!button) return;
  button.disabled = true;
  try {
    await accountApi("/api/auth/sessions/revoke", {
      method: "POST",
      data: { sessionId: button.dataset.revokeSession },
    });
    elements.accountSecurityStatus.textContent = "Cette session a été fermée.";
    await loadAccountSessions();
  } catch (error) {
    elements.accountSecurityStatus.textContent = error instanceof Error ? error.message : "La session n’a pas pu être fermée.";
    button.disabled = false;
  }
}

async function revokeOtherAccountSessions() {
  elements.accountRevokeOtherSessions.disabled = true;
  try {
    const result = await accountApi("/api/auth/sessions/revoke-others", { method: "POST", data: {} });
    elements.accountSecurityStatus.textContent = result.revoked
      ? "Les autres sessions ont été fermées."
      : "Aucune autre session n’était ouverte.";
    await loadAccountSessions();
  } catch (error) {
    elements.accountSecurityStatus.textContent = error instanceof Error ? error.message : "Les autres sessions n’ont pas pu être fermées.";
  } finally {
    elements.accountRevokeOtherSessions.disabled = false;
  }
}

async function handleAccountDeletion(event) {
  event.preventDefault();
  if (elements.accountDeleteConfirmation.value.trim() !== "SUPPRIMER") {
    elements.accountSecurityStatus.textContent = "Tape SUPPRIMER pour confirmer la suppression.";
    return;
  }
  if (!window.confirm("Supprimer définitivement le compte et son carnet synchronisé ? Cette action est irréversible.")) {
    elements.accountDeleteForm.reset();
    resetPasswordVisibility(elements.accountDeleteForm);
    return;
  }
  const submit = event.currentTarget.querySelector('button[type="submit"]');
  submit.disabled = true;
  try {
    await accountApi("/api/auth/account", {
      method: "DELETE",
      data: {
        password: elements.accountDeletePassword.value,
        confirmation: elements.accountDeleteConfirmation.value.trim(),
      },
    });
    clearLocalAccountData();
    accountSession = null;
    accountRevision = null;
    location.reload();
  } catch (error) {
    elements.accountSecurityStatus.textContent = error instanceof Error ? error.message : "Le compte n’a pas pu être supprimé.";
    submit.disabled = false;
  } finally {
    elements.accountDeletePassword.value = "";
    elements.accountDeleteConfirmation.value = "";
    resetPasswordVisibility(elements.accountDeleteForm);
  }
}

async function logoutAccount() {
  elements.accountLogout.disabled = true;
  try {
    if (!(await flushAccountSync())) throw new Error("Synchronise ton carnet avant de te déconnecter.");
    await accountApi("/api/auth/logout", { method: "POST", data: {} });
    accountSession = null;
    accountRevision = null;
    [
      STORAGE_KEY, CALENDAR_STORAGE_KEY, PROFILE_STORAGE_KEY, RESOURCE_TRACKING_KEY,
      ACCOUNT_USER_KEY, ACCOUNT_REVISION_KEY, ACCOUNT_PENDING_KEY,
      LEGACY_STORAGE_KEYS.listings, LEGACY_STORAGE_KEYS.calendar,
    ].forEach((key) => localStorage.removeItem(key));
    markAccountCacheVerified();
    location.reload();
  } catch (error) {
    elements.accountSecurityStatus.textContent = error instanceof Error ? error.message : "Déconnexion impossible pour le moment.";
  } finally {
    elements.accountLogout.disabled = false;
  }
}

async function initializeAccountSession() {
  try {
    const { user } = await accountApi("/api/auth/session");
    const storedAccountId = localStorage.getItem(ACCOUNT_USER_KEY);
    if (storedAccountId && user.id !== storedAccountId) {
      accountSession = null;
      updateAccountButton();
      markAccountCacheLocked("Tu avais ouvert un autre compte sur cet appareil. Connecte-toi pour recharger ton carnet.");
      return;
    }
    accountSession = user;
    updateAccountButton();
    if (localStorage.getItem(ACCOUNT_PENDING_KEY) === "1") {
      accountRevision = localStorage.getItem(ACCOUNT_REVISION_KEY) || null;
      await loadAccountSnapshot(user);
      return;
    }
    await loadAccountSnapshot(user);
    elements.accountSecurityStatus.textContent = "Ton carnet est synchronisé.";
  } catch {
    accountSession = null;
    accountRevision = null;
    updateAccountButton();
    if (localStorage.getItem(ACCOUNT_USER_KEY)) {
      markAccountCacheLocked("La session a expiré ou le service est indisponible. Connecte-toi pour vérifier tes données synchronisées.");
    }
  }
}

function readResourceTracking() {
  try {
    const stored = JSON.parse(localStorage.getItem(RESOURCE_TRACKING_KEY) || "[]");
    const knownResources = new Set(HOUSING_RESOURCES.map((resource) => resource.id));
    return Array.isArray(stored) ? [...new Set(stored.filter((id) => knownResources.has(id)))] : [];
  } catch {
    return [];
  }
}

function updateResourceTrackingStatus() {
  const count = trackedResources.length;
  elements.resourceTrackingStatus.textContent = count
    ? `${count} piste${count > 1 ? "s" : ""} cochée${count > 1 ? "s" : ""} dans ton carnet de recherche.`
    : "Coche une piste après avoir créé ton compte ou ton alerte sur le site concerné.";
}

function renderHousingResources(filter = activeResourceFilter) {
  activeResourceFilter = filter;
  const resources = filter === "all"
    ? HOUSING_RESOURCES
    : HOUSING_RESOURCES.filter((resource) => resource.category === filter);
  elements.resourceGrid.innerHTML = resources.map((resource) => `
    <article class="resource-card">
      <div class="resource-card-heading">
        <span class="resource-icon" aria-hidden="true">
          <img class="resource-logo" data-resource-logo data-fallback-src="https://www.google.com/s2/favicons?sz=128&amp;domain_url=${encodeURIComponent(resource.url)}" src="${safeText(resource.logoUrl)}" alt="" loading="lazy" referrerpolicy="no-referrer" />
          <span class="resource-logo-fallback" hidden>${safeText(resource.logoFallback)}</span>
        </span>
        <div>
          <span class="resource-category-label">${safeText(resource.label)}</span>
          <h3>${safeText(resource.name)}</h3>
        </div>
      </div>
      <span class="resource-audience">${safeText(resource.audience)}</span>
      <p class="resource-description">${safeText(resource.description)}</p>
      <div class="resource-card-links">
        <a class="resource-open-link" href="${safeText(resource.url)}" target="_blank" rel="noopener noreferrer">${safeText(resource.action)} <span aria-hidden="true">↗</span></a>
        ${resource.sourceUrl && resource.sourceUrl !== resource.url
          ? `<a class="resource-source-link" href="${safeText(resource.sourceUrl)}" target="_blank" rel="noopener noreferrer">Infos &amp; conditions</a>`
          : ""}
      </div>
      <label class="resource-track">
        <input type="checkbox" data-resource-track="${safeText(resource.id)}" ${trackedResources.includes(resource.id) ? "checked" : ""} />
        <span>${safeText(resource.trackLabel)}</span>
      </label>
    </article>
  `).join("");
  elements.resourceGrid.querySelectorAll("[data-resource-logo]").forEach((logo) => {
    logo.addEventListener("error", () => {
      if (!logo.dataset.fallbackAttempted && logo.dataset.fallbackSrc) {
        logo.dataset.fallbackAttempted = "true";
        logo.src = logo.dataset.fallbackSrc;
        return;
      }
      logo.hidden = true;
      const fallback = logo.nextElementSibling;
      if (fallback) fallback.hidden = false;
    });
  });
  elements.resourceFilters.querySelectorAll("[data-resource-filter]").forEach((button) => {
    const selected = button.dataset.resourceFilter === activeResourceFilter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  updateResourceTrackingStatus();
}

function toggleResourceTracking(id, checked) {
  const next = new Set(trackedResources);
  if (checked) next.add(id);
  else next.delete(id);
  const previous = trackedResources;
  trackedResources = [...next];
  try {
    localStorage.setItem(RESOURCE_TRACKING_KEY, JSON.stringify(trackedResources));
    updateResourceTrackingStatus();
    scheduleAccountSync();
  } catch {
    trackedResources = previous;
    const checkbox = elements.resourceGrid.querySelector(`[data-resource-track="${CSS.escape(id)}"]`);
    if (checkbox) checkbox.checked = !checked;
    elements.resourceTrackingStatus.textContent = "Cette case n’a pas pu être gardée dans le navigateur. Tu peux toujours utiliser le lien du site.";
  }
}

function normalizeTravelCountryText(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function renderTravelCountryTips(search = "") {
  const query = normalizeTravelCountryText(search.trim());
  const totalCountries = TRAVEL_COUNTRY_REGIONS.reduce((sum, region) => sum + region.countries.length, 0);
  const queryMatchesCountry = query && TRAVEL_COUNTRY_REGIONS.some((region) => region.countries.some((country) => (
    normalizeTravelCountryText(`${country.name} ${country.tip}`).includes(query)
  )));
  let visibleCountries = 0;
  const markup = TRAVEL_COUNTRY_REGIONS.map((region) => {
    const regionMatches = query && !queryMatchesCountry
      && normalizeTravelCountryText(`${region.name} ${region.description}`).includes(query);
    const countries = region.countries.filter((country) => (
      !query
      || regionMatches
      || normalizeTravelCountryText(`${country.name} ${country.tip}`).includes(query)
    ));
    if (!countries.length) return "";
    visibleCountries += countries.length;
    return `
      <details class="travel-country-region"${query ? " open" : ""}>
        <summary class="travel-country-region-summary">
          <span class="travel-country-region-icon" aria-hidden="true">${safeText(region.icon)}</span>
          <span class="travel-country-region-copy">
            <strong>${safeText(region.name)}</strong>
            <small>${countries.length} pays</small>
          </span>
          <span class="travel-country-region-toggle" aria-hidden="true">⌄</span>
        </summary>
        <div class="travel-country-grid">
          ${countries.map((country) => {
            const teaser = country.tip.length > 78 ? `${country.tip.slice(0, 77).trim()}…` : country.tip;
            const extraSource = country.extraSource
              ? `<a href="${safeText(country.extraSource.url)}" target="_blank" rel="noopener noreferrer">${safeText(country.extraSource.label)} ↗</a>`
              : "";
            return `
              <details class="travel-country-card">
                <summary class="travel-country-card-summary">
                  <span class="travel-country-flag" aria-hidden="true">${safeText(country.flag)}</span>
                  <span class="travel-country-card-copy">
                    <strong>${safeText(country.name)}</strong>
                    <small>${safeText(teaser)}</small>
                  </span>
                  <span class="travel-country-card-toggle" aria-hidden="true">⌄</span>
                </summary>
                <div class="travel-country-detail">
                  <p>${safeText(country.tip)}</p>
                  <div class="travel-country-links">
                    <a href="${TRAVEL_COUNTRY_ADVICE_URL}" target="_blank" rel="noopener noreferrer">Conseils officiels par pays · France Diplomatie ↗</a>
                    ${extraSource}
                  </div>
                </div>
              </details>
            `;
          }).join("")}
        </div>
      </details>
    `;
  }).join("");

  elements.travelCountryRegions.innerHTML = markup || '<p class="travel-country-empty">Aucun pays trouvé. Essaie un autre nom ou efface ta recherche.</p>';
  elements.travelCountryCount.textContent = query
    ? `${visibleCountries} ${visibleCountries === 1 ? "pays trouvé" : "pays trouvés"}.`
    : `${totalCountries} pays répertoriés. Ouvre une région ou cherche un pays précis.`;
}

function renderAvatar(container, avatar) {
  container.replaceChildren();
  if (avatar?.kind === "image" && avatar.value) {
    const image = document.createElement("img");
    image.src = avatar.value;
    image.alt = "";
    container.append(image);
  } else {
    container.textContent = avatar?.value || "D";
  }
}

function updateHeaderAvatar() {
  renderAvatar(elements.profileButtonAvatar, profile.avatar);
  elements.profileButtonLabel.textContent = "Mon compte";
  const label = accountSession
    ? `Mon compte synchronisé : ${accountSession.email}`
    : profile.firstName
      ? `Mon compte, profil de ${profile.firstName}`
      : "Ouvrir mon compte";
  elements.profileButton.setAttribute("aria-label", label);
}

function renderProfileAvatarChoices() {
  renderAvatar(elements.profileAvatarPreview, profileDraftAvatar || profile.avatar);
  elements.profileAvatarChoices.querySelectorAll("[data-profile-avatar]").forEach((button) => {
    const selected = profileDraftAvatar?.kind === "preset" && profileDraftAvatar.value === button.dataset.profileAvatar;
    button.setAttribute("aria-pressed", String(selected));
  });
}

function renderProfileTemplates(templates = profile.templates) {
  elements.profileTemplates.innerHTML = templates.map((template) => `
    <article class="profile-template-card" data-profile-template-id="${safeText(template.id)}">
      <div class="profile-template-heading">
        <label class="field-label">Nom du modèle
          <input type="text" data-profile-template-name value="${safeText(template.name)}" maxlength="60" required />
        </label>
        <button type="button" class="profile-template-delete" data-profile-template-delete="${safeText(template.id)}" aria-label="Supprimer le modèle ${safeText(template.name)}">×</button>
      </div>
      <label class="field-label">Ton message
        <textarea data-profile-template-body rows="5" maxlength="3000" required>${safeText(template.body)}</textarea>
      </label>
    </article>
  `).join("");
}

function collectProfileTemplates() {
  return [...elements.profileTemplates.querySelectorAll(".profile-template-card")].map((card) => ({
    id: card.dataset.profileTemplateId || crypto.randomUUID(),
    name: card.querySelector("[data-profile-template-name]").value.trim(),
    body: card.querySelector("[data-profile-template-body]").value.trim(),
  }));
}

function updateProfileFromForm(event) {
  event.preventDefault();
  if (!elements.profileForm.reportValidity()) return;
  const templates = collectProfileTemplates();
  if (!templates.length || templates.some((template) => !template.name || !template.body)) {
    elements.profileStatus.textContent = "Garde au moins un modèle avec un nom et un message.";
    return;
  }
  if (templates.length > 20) {
    elements.profileStatus.textContent = "Tu peux garder jusqu’à 20 modèles de message.";
    return;
  }
  const socialLink = elements.profileForm.elements.socialLink.value.trim();
  if (socialLink && !safeHttpUrl(socialLink)) {
    elements.profileStatus.textContent = "Vérifie le lien social : il doit commencer par http:// ou https://.";
    return;
  }
  const previousProfile = profile;
  profile = {
    firstName: elements.profileForm.elements.firstName.value.trim(),
    lastName: elements.profileForm.elements.lastName.value.trim(),
    email: elements.profileForm.elements.email.value.trim(),
    phone: elements.profileForm.elements.phone.value.trim(),
    socialLink,
    avatar: profileDraftAvatar || profile.avatar,
    templates,
  };
  if (!saveProfile()) {
    profile = previousProfile;
    return;
  }
  updateHeaderAvatar();
  renderAll();
  elements.profileStatus.textContent = accountSession
    ? "Ton espace est enregistré et en file de synchronisation."
    : "Ton espace est enregistré sur cet appareil. Connecte-toi pour le retrouver ailleurs.";
}

async function prepareProfileAvatar(file) {
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    elements.profileAvatarStatus.textContent = "Choisis une image pour ton avatar.";
    elements.profileAvatarFile.value = "";
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    elements.profileAvatarStatus.textContent = "La photo doit faire 10 Mo ou moins.";
    elements.profileAvatarFile.value = "";
    return;
  }
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 320 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("L’image n’a pas pu être préparée.");
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const avatarImage = canvas.toDataURL("image/jpeg", 0.78);
    if (avatarImage.length > 250_000) throw new Error("Cette photo est trop lourde. Essaie une image plus petite.");
    profileDraftAvatar = { kind: "image", value: avatarImage };
    renderProfileAvatarChoices();
    elements.profileAvatarStatus.textContent = "Photo prête. Enregistre ton espace pour la garder.";
  } catch (error) {
    elements.profileAvatarStatus.textContent = error instanceof Error ? error.message : "Cette photo n’a pas pu être chargée.";
  }
}

function openPrivateDocumentDatabase() {
  if (!window.indexedDB) throw new Error("Le stockage local protégé n’est pas disponible dans ce navigateur.");
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(PRIVATE_DOCUMENT_DB, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(PRIVATE_DOCUMENT_STORE)) {
        request.result.createObjectStore(PRIVATE_DOCUMENT_STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new Error("Le coffre local n’a pas pu être ouvert."));
  });
}

async function readPrivateIdentityDocument() {
  const database = await openPrivateDocumentDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const request = database.transaction(PRIVATE_DOCUMENT_STORE, "readonly")
        .objectStore(PRIVATE_DOCUMENT_STORE)
        .get(PRIVATE_DOCUMENT_ID);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(new Error("Le document local n’a pas pu être lu."));
    });
  } finally {
    database.close();
  }
}

async function writePrivateIdentityDocument(record) {
  const database = await openPrivateDocumentDatabase();
  try {
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(PRIVATE_DOCUMENT_STORE, "readwrite");
      transaction.objectStore(PRIVATE_DOCUMENT_STORE).put(record);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(new Error("Le document chiffré n’a pas pu être enregistré."));
      transaction.onabort = () => reject(new Error("L’enregistrement du document a été interrompu."));
    });
  } finally {
    database.close();
  }
}

async function removePrivateIdentityDocument() {
  const database = await openPrivateDocumentDatabase();
  try {
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(PRIVATE_DOCUMENT_STORE, "readwrite");
      transaction.objectStore(PRIVATE_DOCUMENT_STORE).delete(PRIVATE_DOCUMENT_ID);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(new Error("Le document n’a pas pu être supprimé."));
      transaction.onabort = () => reject(new Error("La suppression du document a été interrompue."));
    });
  } finally {
    database.close();
  }
}

async function derivePrivateDocumentKey(passphrase, salt) {
  if (!window.crypto?.subtle) throw new Error("Le chiffrement n’est pas disponible. Ouvre Nid’Ailleurs en HTTPS.");
  const keyMaterial = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return window.crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 310_000, hash: "SHA-256" },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function refreshIdentityDocumentStatus() {
  try {
    const record = await readPrivateIdentityDocument();
    const hasDocument = Boolean(record);
    elements.downloadProfileId.hidden = !hasDocument;
    elements.deleteProfileId.hidden = !hasDocument;
    elements.saveProfileId.textContent = hasDocument ? "Chiffrer et remplacer" : "Chiffrer et enregistrer";
    elements.profileIdStatus.textContent = hasDocument
      ? `Un document chiffré est gardé sur cet appareil depuis le ${new Date(record.savedAt).toLocaleDateString("fr-FR")}.`
      : "Aucun document enregistré. Il ne sera conservé qu’après chiffrement avec ton mot de passe.";
  } catch (error) {
    elements.profileIdStatus.textContent = error instanceof Error ? error.message : "Le coffre local n’a pas pu être consulté.";
    elements.saveProfileId.disabled = true;
  }
}

async function savePrivateIdentityDocument() {
  const file = elements.profileIdFile.files?.[0];
  const passphrase = elements.profileVaultPassphrase.value;
  const confirmation = elements.profileVaultConfirm.value;
  if (!file) {
    elements.profileIdStatus.textContent = "Choisis d’abord une photo ou un PDF.";
    return;
  }
  if (!file.size || file.size > 15 * 1024 * 1024) {
    elements.profileIdStatus.textContent = "Le fichier doit faire 15 Mo ou moins.";
    return;
  }
  if (file.type && file.type !== "application/pdf" && !file.type.startsWith("image/")) {
    elements.profileIdStatus.textContent = "Choisis un PDF ou une photo pour le document.";
    return;
  }
  if (passphrase.length < 12) {
    elements.profileIdStatus.textContent = "Choisis un mot de passe local d’au moins 12 caractères.";
    return;
  }
  if (passphrase !== confirmation) {
    elements.profileIdStatus.textContent = "Les deux mots de passe ne correspondent pas.";
    return;
  }
  try {
    const existing = await readPrivateIdentityDocument();
    if (existing) {
      const confirmed = await requestConfirmation(
        "La pièce d’identité chiffrée existante sera remplacée par ce nouveau fichier.",
        "Remplacer le document ?",
      );
      if (!confirmed) return;
    }
    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const key = await derivePrivateDocumentKey(passphrase, salt);
    const ciphertext = await window.crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, await file.arrayBuffer());
    await writePrivateIdentityDocument({
      id: PRIVATE_DOCUMENT_ID,
      version: 1,
      salt,
      iv,
      ciphertext,
      mimeType: file.type || "application/octet-stream",
      savedAt: Date.now(),
    });
    elements.profileIdFile.value = "";
    elements.profileVaultPassphrase.value = "";
    elements.profileVaultConfirm.value = "";
    await refreshIdentityDocumentStatus();
    elements.profileIdStatus.textContent = "Pièce chiffrée et enregistrée sur cet appareil. Elle ne sera jamais jointe ou envoyée sans ton action.";
  } catch (error) {
    elements.profileIdStatus.textContent = error instanceof Error ? error.message : "Le document n’a pas pu être chiffré.";
  } finally {
    elements.profileVaultPassphrase.value = "";
    elements.profileVaultConfirm.value = "";
  }
}

async function downloadPrivateIdentityDocument() {
  const passphrase = elements.profileVaultPassphrase.value;
  if (!passphrase) {
    elements.profileIdStatus.textContent = "Saisis ton mot de passe local pour déchiffrer le document.";
    return;
  }
  try {
    const record = await readPrivateIdentityDocument();
    if (!record) {
      elements.profileIdStatus.textContent = "Aucun document n’est enregistré.";
      return;
    }
    const salt = record.salt instanceof Uint8Array ? record.salt : new Uint8Array(record.salt);
    const iv = record.iv instanceof Uint8Array ? record.iv : new Uint8Array(record.iv);
    const key = await derivePrivateDocumentKey(passphrase, salt);
    const plaintext = await window.crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, record.ciphertext);
    const mimeType = record.mimeType || "application/octet-stream";
    const extension = {
      "application/pdf": "pdf",
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/gif": "gif",
      "image/heic": "heic",
      "image/heif": "heic",
    }[mimeType] || "bin";
    const downloadUrl = URL.createObjectURL(new Blob([plaintext], { type: mimeType }));
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `ma-piece-identite.${extension}`;
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    elements.profileIdStatus.textContent = "Document déchiffré et téléchargé. Ajoute-le toi-même uniquement si tu le souhaites.";
  } catch (error) {
    elements.profileIdStatus.textContent = error instanceof DOMException && error.name === "OperationError"
      ? "Mot de passe incorrect ou document illisible."
      : error instanceof Error ? error.message : "Le document n’a pas pu être déchiffré.";
  } finally {
    elements.profileVaultPassphrase.value = "";
  }
}

async function deletePrivateIdentityDocument() {
  const confirmed = await requestConfirmation(
    "La pièce d’identité chiffrée sera supprimée de ce navigateur. Cette action est irréversible.",
    "Supprimer le document ?",
  );
  if (!confirmed) return;
  try {
    await removePrivateIdentityDocument();
    elements.profileIdStatus.textContent = "Le document chiffré a été supprimé de cet appareil.";
    elements.profileVaultPassphrase.value = "";
    elements.profileVaultConfirm.value = "";
    await refreshIdentityDocumentStatus();
  } catch (error) {
    elements.profileIdStatus.textContent = error instanceof Error ? error.message : "Le document n’a pas pu être supprimé.";
  }
}

function readStoredValue(key, legacyKey) {
  return localStorage.getItem(key) ?? localStorage.getItem(legacyKey);
}

function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function readCalendar() {
  const initial = {
    targetDate: DEFAULT_TARGET_DATE,
    events: [],
    tasks: DEFAULT_TASKS.map((title, index) => ({ id: `starter-${index}`, title, done: false, starter: true })),
  };
  try {
    const stored = JSON.parse(readStoredValue(CALENDAR_STORAGE_KEY, LEGACY_STORAGE_KEYS.calendar) || "null");
    if (!stored || typeof stored !== "object") return initial;
    return {
      targetDate: validDate(stored.targetDate) ? stored.targetDate : DEFAULT_TARGET_DATE,
      events: Array.isArray(stored.events) ? stored.events.filter((event) => (
        event && typeof event.id === "string" && typeof event.title === "string"
        && validDate(event.date) && EVENT_KINDS[event.kind]
      )) : [],
      tasks: Array.isArray(stored.tasks) ? stored.tasks.filter((task) => (
        task && typeof task.id === "string" && typeof task.title === "string" && typeof task.done === "boolean"
      )) : initial.tasks,
    };
  } catch {
    return initial;
  }
}

function saveCalendar() {
  try {
    localStorage.setItem(CALENDAR_STORAGE_KEY, JSON.stringify(calendar));
    elements.calendarError.textContent = "";
    elements.calendarError.classList.remove("visible");
    scheduleAccountSync();
  } catch {
    elements.calendarError.textContent = "La sauvegarde n’a pas fonctionné. Vérifie l’espace disponible dans ton navigateur.";
    elements.calendarError.classList.add("visible");
  }
}

function isValidListing(item) {
  return item && typeof item.id === "string" && typeof item.title === "string"
    && typeof item.address === "string" && Number.isFinite(item.lat) && Number.isFinite(item.lng);
}

function saveListings() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
    scheduleAccountSync();
    return true;
  } catch {
    showFormError("Impossible d’enregistrer les changements dans ce navigateur. Vérifie l’espace de stockage disponible.");
    return false;
  }
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function safeHttpUrl(value) {
  try {
    const url = new URL(String(value || "").trim());
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function imageUrlFromInput(value) {
  const rawUrl = String(value || "").trim();
  if (!rawUrl) return "";
  const starts = [...rawUrl.matchAll(/https?:\/\//gi)];
  const candidates = starts.map((match, index) => rawUrl.slice(match.index, starts[index + 1]?.index ?? rawUrl.length).trim());
  const directImage = candidates.find((candidate) => /\.(?:jpe?g|png|webp|gif|avif)(?:[?#].*)?$/i.test(candidate));
  return safeHttpUrl(directImage || candidates[candidates.length - 1] || rawUrl);
}

function safeLocalImageData(value) {
  return typeof value === "string" && /^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(value) ? value : "";
}

function getListingPhotos(listing) {
  const storedPhotos = Array.isArray(listing.photos)
    ? listing.photos.map((photo) => safeLocalImageData(photo) || imageUrlFromInput(photo)).filter(Boolean)
    : [];
  if (storedPhotos.length) return [...new Set(storedPhotos)];
  return [...new Set([imageUrlFromInput(listing.imageUrl), safeLocalImageData(listing.imageData)].filter(Boolean))];
}

function showPhotoHoverPreview(source, caption) {
  if (!source || elements.photoLightbox.open) return;
  elements.photoHoverImage.src = source;
  elements.photoHoverImage.alt = caption;
  elements.photoHoverCaption.textContent = caption;
  elements.photoHoverPreview.hidden = false;
}

function hidePhotoHoverPreview() {
  elements.photoHoverPreview.hidden = true;
  elements.photoHoverImage.removeAttribute("src");
  elements.photoHoverCaption.textContent = "";
}

function renderPhotoLightboxImage() {
  const source = lightboxPhotos[lightboxPhotoIndex];
  if (!source) return;
  const caption = lightboxPhotoTitle
    ? `Photo ${lightboxPhotoIndex + 1} de ${lightboxPhotos.length} · ${lightboxPhotoTitle}`
    : `Photo ${lightboxPhotoIndex + 1} de ${lightboxPhotos.length}`;
  elements.photoLightboxStage.classList.toggle("has-multiple", lightboxPhotos.length > 1);
  elements.photoLightboxPrevious.hidden = lightboxPhotos.length < 2;
  elements.photoLightboxNext.hidden = lightboxPhotos.length < 2;
  elements.photoLightboxImage.src = source;
  elements.photoLightboxImage.alt = caption;
  elements.photoLightboxCaption.textContent = caption;
}

function openPhotoLightbox(photos, index, title = "") {
  if (!Array.isArray(photos) || !photos.length || elements.photoLightbox.open) return;
  lightboxPhotos = photos.filter(Boolean);
  if (!lightboxPhotos.length) return;
  lightboxPhotoIndex = Math.max(0, Math.min(lightboxPhotos.length - 1, Number(index) || 0));
  lightboxPhotoTitle = String(title || "").trim();
  hidePhotoHoverPreview();
  photoLightboxTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  renderPhotoLightboxImage();
  elements.photoLightbox.showModal();
  elements.photoLightboxClose.focus();
}

function showAdjacentLightboxPhoto(direction) {
  if (lightboxPhotos.length < 2) return;
  lightboxPhotoIndex = (lightboxPhotoIndex + direction + lightboxPhotos.length) % lightboxPhotos.length;
  renderPhotoLightboxImage();
}

function closePhotoLightbox() {
  if (elements.photoLightbox.open) elements.photoLightbox.close();
}

function handlePhotoPreviewPointerOver(event) {
  const button = event.target instanceof Element ? event.target.closest("[data-photo-preview]") : null;
  const relatedTarget = event.relatedTarget instanceof Node ? event.relatedTarget : null;
  if (!button || (relatedTarget && button.contains(relatedTarget))) return;
  const image = button.querySelector("img");
  if (image) showPhotoHoverPreview(image.currentSrc || image.src, button.dataset.photoPreviewCaption || "Photo du logement");
}

function handlePhotoPreviewPointerOut(event) {
  const button = event.target instanceof Element ? event.target.closest("[data-photo-preview]") : null;
  const relatedTarget = event.relatedTarget instanceof Node ? event.relatedTarget : null;
  if (!button || (relatedTarget && button.contains(relatedTarget))) return;
  hidePhotoHoverPreview();
}

function renderPhotoEditor() {
  elements.photoEditorGallery.innerHTML = editorPhotos.map((source, index) => `
    <div class="photo-editor-item">
      <button type="button" class="photo-editor-preview-button" data-photo-preview data-photo-preview-caption="Photo ${index + 1}" data-editor-photo-preview="${index}" aria-label="Agrandir la photo ${index + 1}">
        <img src="${safeText(source)}" alt="" loading="lazy" referrerpolicy="no-referrer" />
      </button>
      <button type="button" class="photo-remove-button" data-editor-photo-remove="${index}" aria-label="Retirer la photo ${index + 1}">×</button>
    </div>
  `).join("");
  elements.photoStatus.textContent = editorPhotos.length ? `${editorPhotos.length} photo${editorPhotos.length > 1 ? "s" : ""}` : "";
  elements.clearGalleryButton.hidden = editorPhotos.length === 0;
}

function addPhotoLink() {
  const input = elements.form.elements.imageUrl;
  const rawUrl = String(input.value || "").trim();
  if (!rawUrl) return true;
  const photo = imageUrlFromInput(rawUrl);
  if (!photo) {
    showFormError("Le lien de la photo doit commencer par https:// ou http://.");
    return false;
  }
  if (!editorPhotos.includes(photo)) {
    editorPhotos.push(photo);
    renderPhotoEditor();
  }
  input.value = "";
  showFormError("");
  return true;
}

function handlePhotoEditorGalleryClick(event) {
  const removeButton = event.target.closest("[data-editor-photo-remove]");
  if (removeButton) {
    const index = Number(removeButton.dataset.editorPhotoRemove);
    if (!Number.isInteger(index) || index < 0 || index >= editorPhotos.length) return;
    editorPhotos.splice(index, 1);
    renderPhotoEditor();
    return;
  }
  const previewButton = event.target.closest("[data-editor-photo-preview]");
  if (!previewButton) return;
  const index = Number(previewButton.dataset.editorPhotoPreview);
  if (!Number.isInteger(index) || index < 0 || index >= editorPhotos.length) return;
  openPhotoLightbox(editorPhotos, index, elements.form.elements.title.value.trim());
}

async function importPhotos() {
  const files = [...(elements.imageFile.files || [])];
  if (!files.length) return;
  const request = ++photoImportToken;
  const failures = [];
  photoImportInProgress = true;
  elements.saveButton.disabled = true;
  elements.photoStatus.textContent = "Préparation des photos…";
  showFormError("");
  try {
    for (const file of files) {
      try {
        const imageData = await compressPhoto(file);
        if (request !== photoImportToken || !elements.modal.classList.contains("open")) return;
        if (!editorPhotos.includes(imageData)) {
          editorPhotos.push(imageData);
        }
      } catch (error) {
        failures.push(`${file.name} : ${error instanceof Error ? error.message : "photo impossible à préparer"}`);
      }
    }
    if (request !== photoImportToken) return;
    renderPhotoEditor();
    if (failures.length) showFormError(failures.join(" "));
  } finally {
    if (request === photoImportToken) {
      photoImportInProgress = false;
      elements.saveButton.disabled = false;
      elements.imageFile.value = "";
    }
  }
}

async function compressPhoto(file) {
  if (!file?.type.startsWith("image/")) throw new Error("Choisis un fichier image.");
  if (file.size > 12 * 1024 * 1024) throw new Error("Cette image dépasse la limite de 12 Mo.");
  const reader = new FileReader();
  const source = await new Promise((resolve, reject) => {
    reader.addEventListener("load", () => resolve(String(reader.result)));
    reader.addEventListener("error", () => reject(new Error("Impossible de lire ce fichier image.")));
    reader.readAsDataURL(file);
  });
  const image = new Image();
  await new Promise((resolve, reject) => {
    image.addEventListener("load", resolve, { once: true });
    image.addEventListener("error", () => reject(new Error("Cette image ne peut pas être ouverte.")), { once: true });
    image.src = source;
  });
  const scale = Math.min(1, 1200 / image.width, 900 / image.height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Impossible de préparer cette image.");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const imageData = canvas.toDataURL("image/jpeg", 0.72);
  if (imageData.length > 500000) throw new Error("Cette image reste trop volumineuse après réduction.");
  return imageData;
}

function parseOptionalHttpUrl(value, errorMessage) {
  const rawUrl = String(value || "").trim();
  const safeUrl = safeHttpUrl(rawUrl);
  if (rawUrl && !safeUrl) throw new Error(errorMessage);
  return safeUrl;
}

function formatPrice(value, currency = "EUR") {
  if (!Number.isFinite(Number(value)) || Number(value) <= 0) return "Loyer non renseigné";
  try {
    return `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Number(value))} ${currency === "EUR" ? "€" : currency}`;
  } catch {
    return `${value} ${currency}`;
  }
}

function countryCode(listing) {
  return (listing.countryCode || "").toLowerCase();
}

function isInRegion(listing, region) {
  if (region === "all") return true;
  return (REGIONS[region] || []).includes(countryCode(listing));
}

function visibleListings() {
  const query = elements.search.value.trim().toLocaleLowerCase("fr");
  return listings
    .filter((listing) => isInRegion(listing, activeRegion))
    .filter((listing) => activeFilter === "all"
      || (activeFilter === "favorite" ? listing.favorite : listing.status === activeFilter))
    .filter((listing) => !query || [listing.title, listing.address, listing.city, listing.country, listing.type]
      .some((value) => String(value || "").toLocaleLowerCase("fr").includes(query)))
    .sort((a, b) => sortNewestFirst ? b.createdAt - a.createdAt : a.createdAt - b.createdAt);
}

function getUpcomingVisitCount() {
  const today = todayISO();
  const visitEvents = calendar.events.filter((event) => event.kind === "visit");
  const upcomingEvents = visitEvents.filter((event) => !event.done && event.date >= today);
  const listingsWithVisitEvents = new Set(visitEvents.map((event) => event.listingId).filter(Boolean));
  const unscheduledVisitListings = listings.filter((listing) => (
    listing.status === "visit" && !listingsWithVisitEvents.has(listing.id)
  ));
  return upcomingEvents.length + unscheduledVisitListings.length;
}

function renderStats() {
  document.querySelector("#stat-total").textContent = listings.length;
  document.querySelector("#nav-count").textContent = listings.length;
  document.querySelector("#heading-count").textContent = listings.length;
  document.querySelector("#filter-all-count").textContent = listings.length;
  const applicationCount = listings.filter((item) => item.status === "application").length;
  const visitCount = getUpcomingVisitCount();
  document.querySelector("#stat-applications").textContent = applicationCount;
  document.querySelector("#stat-visits").textContent = visitCount;
  document.querySelector(".stat-card-homes").classList.toggle("has-value", listings.length > 0);
  document.querySelector(".stat-card-applications").classList.toggle("has-value", applicationCount > 0);
  document.querySelector(".stat-card-visits").classList.toggle("has-value", visitCount > 0);
  Object.keys(STATUS).forEach((status) => {
    const count = document.querySelector(`#filter-${status}-count`);
    if (count) count.textContent = listings.filter((item) => item.status === status).length;
  });
  document.querySelector("#filter-favorite-count").textContent = listings.filter((item) => item.favorite).length;
}

function defaultWorldClocks() {
  return DEFAULT_WORLD_CLOCKS.map((clock) => ({ ...clock }));
}

function isValidWorldClockTimeZone(timeZone) {
  try {
    new Intl.DateTimeFormat("fr-FR", { timeZone });
    return true;
  } catch {
    return false;
  }
}

function isValidWorldClockLocation(location) {
  return Boolean(location && typeof location.name === "string" && location.name.trim()
    && typeof location.timezone === "string" && isValidWorldClockTimeZone(location.timezone)
    && Number.isFinite(Number(location.latitude)) && Math.abs(Number(location.latitude)) <= 90
    && Number.isFinite(Number(location.longitude)) && Math.abs(Number(location.longitude)) <= 180);
}

function readWorldClocks() {
  try {
    const stored = localStorage.getItem(WORLD_CLOCK_STORAGE_KEY);
    if (stored === null) return defaultWorldClocks();
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return defaultWorldClocks();
    return parsed.flatMap((clock) => {
      if (!clock || typeof clock !== "object"
        || typeof clock.id !== "string" || typeof clock.city !== "string" || !clock.city.trim()
        || typeof clock.country !== "string" || !clock.country.trim()
        || typeof clock.timeZone !== "string" || !isValidWorldClockTimeZone(clock.timeZone)) return [];
      const latitude = clock.latitude === null || clock.latitude === undefined ? null : Number(clock.latitude);
      const longitude = clock.longitude === null || clock.longitude === undefined ? null : Number(clock.longitude);
      return [{
        id: clock.id.slice(0, 80),
        city: clock.city.trim().slice(0, 60),
        country: clock.country.trim().slice(0, 60),
        timeZone: clock.timeZone.trim().slice(0, 100),
        latitude: Number.isFinite(latitude) && Math.abs(latitude) <= 90 ? latitude : null,
        longitude: Number.isFinite(longitude) && Math.abs(longitude) <= 180 ? longitude : null,
      }];
    });
  } catch {
    return defaultWorldClocks();
  }
}

function getWorldClockFormatters(timeZone) {
  if (!WORLD_CLOCK_FORMATTERS.has(timeZone)) {
    WORLD_CLOCK_FORMATTERS.set(timeZone, {
      time: new Intl.DateTimeFormat("fr-FR", { timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }),
      date: new Intl.DateTimeFormat("fr-FR", { timeZone, weekday: "short", day: "numeric", month: "short" }),
      offset: new Intl.DateTimeFormat("en-GB", { timeZone, timeZoneName: "short" }),
    });
  }
  return WORLD_CLOCK_FORMATTERS.get(timeZone);
}

function getWorldClockWeekForecastUrl(clock) {
  const url = new URL("https://www.google.com/search");
  url.searchParams.set("q", `météo ${clock.city} ${clock.country} 7 jours`);
  return url.href;
}

function renderWorldClocks() {
  elements.worldClockGrid.innerHTML = worldClocks.length
    ? worldClocks.map((clock) => `
      <article class="world-clock-card" data-world-clock="${safeText(clock.timeZone)}" data-world-clock-id="${safeText(clock.id)}" aria-label="Heure actuelle à ${safeText(clock.city)}, ${safeText(clock.country)}">
        <div class="world-clock-card-heading">
          <div><strong>${safeText(clock.city)}</strong><span>${safeText(clock.country)}</span></div>
          <button type="button" class="world-clock-remove" data-remove-world-clock="${safeText(clock.id)}" aria-label="Retirer l’horloge de ${safeText(clock.city)}">×</button>
        </div>
        <time class="world-clock-time" data-clock-time></time>
        <div class="world-clock-footer"><span data-clock-date></span><span data-clock-offset></span></div>
        <div class="world-clock-weather" data-clock-weather role="status" aria-live="polite" aria-label="${safeText(clock.weather?.ariaLabel || "Météo en cours de chargement")}">
          <span class="world-clock-weather-icon" data-weather-icon aria-hidden="true">${safeText(clock.weather?.icon || "⏳")}</span>
          <span data-weather-summary>${safeText(clock.weather?.summary || "Météo en route…")}</span>
        </div>
        <a class="world-clock-week-link" href="${safeText(getWorldClockWeekForecastUrl(clock))}" target="_blank" rel="noopener noreferrer" aria-label="Voir la météo sur sept jours pour ${safeText(clock.city)}, ${safeText(clock.country)}">Météo sur 7 jours ↗</a>
      </article>
    `).join("")
    : '<p class="world-clock-empty">Tes horloges sont au repos. Ajoute une ville quand tu veux.</p>';
  updateWorldClocks();
}

function updateWorldClocks() {
  const now = new Date();
  document.querySelectorAll(".world-clock-card[data-world-clock]").forEach((card) => {
    const formatters = getWorldClockFormatters(card.dataset.worldClock);
    const time = card.querySelector("[data-clock-time]");
    const date = card.querySelector("[data-clock-date]");
    const offset = card.querySelector("[data-clock-offset]");
    if (time) {
      time.dateTime = now.toISOString();
      time.textContent = formatters.time.format(now);
    }
    if (date) date.textContent = formatters.date.format(now);
    if (offset) {
      const zone = formatters.offset.formatToParts(now).find((part) => part.type === "timeZoneName")?.value || "";
      offset.textContent = zone.replace(/^GMT/, "UTC");
    }
  });
}

function saveWorldClocks() {
  try {
    const savedClocks = worldClocks.map(({ id, city, country, timeZone, latitude, longitude }) => ({
      id, city, country, timeZone, latitude, longitude,
    }));
    localStorage.setItem(WORLD_CLOCK_STORAGE_KEY, JSON.stringify(savedClocks));
    return true;
  } catch {
    elements.worldClockStatus.textContent = "Le navigateur n’a pas pu enregistrer tes horloges. Libère un peu d’espace puis réessaie.";
    return false;
  }
}

async function searchOpenMeteoLocations(name, count, signal) {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", name);
  url.searchParams.set("count", String(count));
  url.searchParams.set("language", "fr");
  url.searchParams.set("format", "json");
  const response = await fetch(url, signal ? { signal } : undefined);
  if (!response.ok) throw new Error("La recherche de cette ville est momentanément indisponible.");
  const result = await response.json();
  return Array.isArray(result.results) ? result.results : [];
}

function normalizeWorldClockSearchText(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

async function geocodeWorldClockLocation(city, country) {
  const locations = await searchOpenMeteoLocations(`${city}, ${country}`, 10);
  if (!locations.length) throw new Error("Ville introuvable. Vérifie son nom et son pays.");
  const normalizedCountry = normalizeWorldClockSearchText(country);
  const location = locations.find((item) => (
    normalizeWorldClockSearchText(item.country) === normalizedCountry
    || normalizeWorldClockSearchText(item.country_code) === normalizedCountry
  )) || locations[0];
  if (!isValidWorldClockLocation(location)) {
    throw new Error("Le fuseau ou les coordonnées de cette ville n’ont pas pu être déterminés.");
  }
  return location;
}

function populateWorldClockCountries() {
  const countries = new Set(DEFAULT_WORLD_CLOCKS.map((clock) => clock.country));
  TRAVEL_COUNTRY_REGIONS.forEach((region) => region.countries.forEach((country) => countries.add(country.name)));
  elements.worldClockCountries.innerHTML = [...countries]
    .sort((first, second) => first.localeCompare(second, "fr"))
    .map((country) => `<option value="${safeText(country)}"></option>`)
    .join("");
}

function hideWorldClockCitySuggestions() {
  window.clearTimeout(worldClockSearchTimer);
  worldClockSearchToken += 1;
  worldClockSearchController?.abort();
  worldClockSearchController = null;
  worldClockSearchResults = [];
  elements.worldClockCitySuggestions.hidden = true;
  elements.worldClockCitySuggestions.replaceChildren();
  elements.worldClockCity.setAttribute("aria-expanded", "false");
}

function renderWorldClockCitySuggestions(locations, query) {
  worldClockSearchResults = locations;
  if (!locations.length) {
    elements.worldClockCitySuggestions.innerHTML = '<div class="world-clock-suggestion-empty">Aucune ville trouvée pour cette recherche.</div>';
  } else {
    elements.worldClockCitySuggestions.innerHTML = locations.map((location, index) => {
      const details = [location.admin1, location.country].filter(Boolean).join(" · ");
      return `
        <button type="button" class="world-clock-city-suggestion" role="option" aria-selected="false" data-world-clock-location="${index}">
          <strong>${safeText(location.name || query)}</strong>
          <span>${safeText(details || location.country_code || location.timezone || "")}</span>
        </button>
      `;
    }).join("");
  }
  elements.worldClockCitySuggestions.hidden = false;
  elements.worldClockCity.setAttribute("aria-expanded", "true");
}

async function searchWorldClockLocations(query, country, token) {
  const controller = new AbortController();
  worldClockSearchController = controller;
  elements.worldClockCitySuggestions.innerHTML = '<div class="world-clock-suggestion-empty">Recherche des villes…</div>';
  elements.worldClockCitySuggestions.hidden = false;
  elements.worldClockCity.setAttribute("aria-expanded", "true");
  try {
    const locations = (await searchOpenMeteoLocations(country ? `${query}, ${country}` : query, 8, controller.signal))
      .filter(isValidWorldClockLocation);
    if (token !== worldClockSearchToken) return;
    renderWorldClockCitySuggestions(locations, query);
  } catch (error) {
    if (error?.name === "AbortError") return;
    if (token !== worldClockSearchToken) return;
    worldClockCitySuggestionsMessage(error instanceof Error ? error.message : "Suggestions momentanément indisponibles.");
  } finally {
    if (token === worldClockSearchToken) worldClockSearchController = null;
  }
}

function worldClockCitySuggestionsMessage(message) {
  elements.worldClockCitySuggestions.innerHTML = `<div class="world-clock-suggestion-empty">${safeText(message)}</div>`;
  elements.worldClockCitySuggestions.hidden = false;
  elements.worldClockCity.setAttribute("aria-expanded", "true");
}

function scheduleWorldClockLocationSearch() {
  selectedWorldClockLocation = null;
  elements.worldClockStatus.textContent = "";
  const token = ++worldClockSearchToken;
  window.clearTimeout(worldClockSearchTimer);
  worldClockSearchController?.abort();
  worldClockSearchController = null;
  const query = elements.worldClockCity.value.trim();
  if (query.length < 2) {
    hideWorldClockCitySuggestions();
    return;
  }
  worldClockSearchResults = [];
  elements.worldClockCitySuggestions.innerHTML = '<div class="world-clock-suggestion-empty">Recherche des villes…</div>';
  elements.worldClockCitySuggestions.hidden = false;
  elements.worldClockCity.setAttribute("aria-expanded", "true");
  worldClockSearchTimer = window.setTimeout(
    () => void searchWorldClockLocations(query, elements.worldClockCountry.value.trim(), token),
    300,
  );
}

function handleWorldClockCitySuggestionClick(event) {
  const button = event.target instanceof Element ? event.target.closest("[data-world-clock-location]") : null;
  if (!button) return;
  const location = worldClockSearchResults[Number(button.dataset.worldClockLocation)];
  if (!location) return;
  selectedWorldClockLocation = {
    ...location,
    country: location.country || elements.worldClockCountry.value.trim(),
  };
  elements.worldClockCity.value = location.name || "";
  elements.worldClockCountry.value = location.country || elements.worldClockCountry.value.trim();
  hideWorldClockCitySuggestions();
  elements.worldClockCity.focus();
}

function handleWorldClockCityKeydown(event) {
  if (event.key === "Escape") {
    hideWorldClockCitySuggestions();
    return;
  }
  if (elements.worldClockCitySuggestions.hidden) return;
  if (event.key === "ArrowDown") {
    event.preventDefault();
    elements.worldClockCitySuggestions.querySelector("[data-world-clock-location]")?.focus();
  } else if (event.key === "Enter") {
    const option = elements.worldClockCitySuggestions.querySelector("[data-world-clock-location]:focus")
      || elements.worldClockCitySuggestions.querySelector("[data-world-clock-location]");
    if (option) {
      event.preventDefault();
      option.click();
    }
  }
}

function handleWorldClockSuggestionKeydown(event) {
  if (event.key === "Escape") {
    hideWorldClockCitySuggestions();
    elements.worldClockCity.focus();
    return;
  }
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  const options = [...elements.worldClockCitySuggestions.querySelectorAll("[data-world-clock-location]")];
  const currentIndex = options.indexOf(document.activeElement);
  const nextIndex = event.key === "ArrowDown"
    ? Math.min(options.length - 1, currentIndex + 1)
    : Math.max(0, currentIndex - 1);
  if (options[nextIndex]) {
    event.preventDefault();
    options[nextIndex].focus();
  }
}

function describeWeatherCode(value) {
  const code = Number(value);
  const conditions = new Map([
    [0, ["☀️", "Ciel dégagé"]],
    [1, ["🌤️", "Peu nuageux"]],
    [2, ["⛅", "Éclaircies"]],
    [3, ["☁️", "Couvert"]],
    [45, ["☁️", "Brouillard"]],
    [48, ["☁️", "Brouillard givrant"]],
    [51, ["🌦️", "Bruine légère"]],
    [53, ["🌦️", "Bruine"]],
    [55, ["🌧️", "Bruine dense"]],
    [56, ["🌧️", "Bruine verglaçante"]],
    [57, ["🌧️", "Bruine verglaçante dense"]],
    [61, ["🌦️", "Pluie légère"]],
    [63, ["🌧️", "Pluie modérée"]],
    [65, ["🌧️", "Forte pluie"]],
    [66, ["🌧️", "Pluie verglaçante"]],
    [67, ["🌧️", "Forte pluie verglaçante"]],
    [71, ["🌨️", "Neige légère"]],
    [73, ["🌨️", "Neige modérée"]],
    [75, ["❄️", "Forte neige"]],
    [77, ["🌨️", "Grains de neige"]],
    [80, ["🌦️", "Averses légères"]],
    [81, ["🌧️", "Averses"]],
    [82, ["🌧️", "Fortes averses"]],
    [85, ["🌨️", "Averses de neige"]],
    [86, ["❄️", "Fortes averses de neige"]],
    [95, ["⛈️", "Orage"]],
    [96, ["⛈️", "Orage et grêle"]],
    [99, ["⛈️", "Orage et forte grêle"]],
  ]);
  return conditions.get(code) || ["🌤️", "Temps variable"];
}

function setWorldClockWeather(clock, iconText, summaryText, accessibleSummary) {
  clock.weather = { icon: iconText, summary: summaryText, ariaLabel: accessibleSummary };
  const card = [...elements.worldClockGrid.querySelectorAll(".world-clock-card")]
    .find((item) => item.dataset.worldClockId === clock.id);
  const weather = card?.querySelector("[data-clock-weather]");
  const icon = weather?.querySelector("[data-weather-icon]");
  const summary = weather?.querySelector("[data-weather-summary]");
  if (!weather || !icon || !summary) return;
  icon.textContent = iconText;
  summary.textContent = summaryText;
  weather.setAttribute("aria-label", accessibleSummary);
}

async function loadWorldClockWeather(clock) {
  if (!worldClocks.some((item) => item.id === clock.id)) return;
  if (!Number.isFinite(clock.latitude) || !Number.isFinite(clock.longitude)) {
    setWorldClockWeather(clock, "🌦️", "Météo indisponible", "La météo n’est pas disponible pour cette ville.");
    return;
  }

  setWorldClockWeather(clock, "⏳", "Météo en route…", "Météo en cours de chargement.");
  try {
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.searchParams.set("latitude", String(clock.latitude));
    url.searchParams.set("longitude", String(clock.longitude));
    url.searchParams.set("current", "temperature_2m,apparent_temperature,weather_code");
    url.searchParams.set("temperature_unit", "celsius");
    url.searchParams.set("timezone", clock.timeZone);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Open-Meteo a répondu ${response.status}.`);
    const result = await response.json();
    const current = result.current;
    if (!current || !Number.isFinite(Number(current.temperature_2m))) {
      throw new Error("La météo reçue est incomplète.");
    }
    if (!worldClocks.some((item) => item.id === clock.id)) return;
    const [weatherIcon, description] = describeWeatherCode(current.weather_code);
    const temperature = Math.round(Number(current.temperature_2m));
    const apparent = current.apparent_temperature === null || current.apparent_temperature === undefined
      ? Number.NaN
      : Number(current.apparent_temperature);
    const feelsLike = Number.isFinite(apparent) && Math.abs(Math.round(apparent) - temperature) >= 3
      ? ` · ressenti ${Math.round(apparent)}°C`
      : "";
    setWorldClockWeather(clock, weatherIcon, `${temperature}°C · ${description}${feelsLike}`, `Météo actuelle : ${temperature} degrés Celsius, ${description}${feelsLike}.`);
  } catch {
    if (!worldClocks.some((item) => item.id === clock.id)) return;
    setWorldClockWeather(clock, "🌦️", "Météo indisponible", "La météo est momentanément indisponible.");
  }
}

async function refreshWorldClockWeather() {
  const now = Date.now();
  if (worldClockWeatherRefreshPromise || now - lastWorldClockWeatherRefresh < WORLD_CLOCK_WEATHER_REFRESH_INTERVAL) return;
  lastWorldClockWeatherRefresh = now;
  worldClockWeatherRefreshPromise = Promise.all(worldClocks.map(loadWorldClockWeather))
    .finally(() => { worldClockWeatherRefreshPromise = null; });
  await worldClockWeatherRefreshPromise;
}

function toggleWorldClockForm(open) {
  elements.worldClockForm.hidden = !open;
  elements.worldClockAddToggle.setAttribute("aria-expanded", String(open));
  elements.worldClockStatus.textContent = "";
  selectedWorldClockLocation = null;
  hideWorldClockCitySuggestions();
  if (open) elements.worldClockForm.elements.city.focus();
  else elements.worldClockForm.reset();
}

async function handleWorldClockFormSubmit(event) {
  event.preventDefault();
  const city = elements.worldClockForm.elements.city.value.trim();
  const country = elements.worldClockForm.elements.country.value.trim();
  const submit = elements.worldClockForm.querySelector('button[type="submit"]');
  if (!city || !country) {
    elements.worldClockStatus.textContent = "Indique la ville et le pays pour continuer.";
    return;
  }
  submit.disabled = true;
  elements.worldClockStatus.textContent = `On cherche ${city}, ${country}…`;
  try {
    const selectionMatches = selectedWorldClockLocation
      && normalizeWorldClockSearchText(selectedWorldClockLocation.name) === normalizeWorldClockSearchText(city)
      && normalizeWorldClockSearchText(selectedWorldClockLocation.country || country) === normalizeWorldClockSearchText(country);
    const location = selectionMatches
      ? selectedWorldClockLocation
      : await geocodeWorldClockLocation(city, country);
    const nextClock = {
      id: crypto.randomUUID(),
      city: String(location.name || city).slice(0, 60),
      country: String(location.country || country).slice(0, 60),
      timeZone: String(location.timezone),
      latitude: Number(location.latitude),
      longitude: Number(location.longitude),
    };
    const duplicate = worldClocks.some((clock) => (
      normalizeWorldClockSearchText(clock.city) === normalizeWorldClockSearchText(nextClock.city)
      && normalizeWorldClockSearchText(clock.country) === normalizeWorldClockSearchText(nextClock.country)
    ));
    if (duplicate) {
      elements.worldClockStatus.textContent = `${nextClock.city} est déjà dans tes horloges.`;
      return;
    }
    worldClocks.push(nextClock);
    if (!saveWorldClocks()) {
      worldClocks.pop();
      return;
    }
    renderWorldClocks();
    toggleWorldClockForm(false);
    elements.worldClockStatus.textContent = `${nextClock.city}, ${nextClock.country} a rejoint tes horloges.`;
    elements.worldClockAddToggle.focus();
    void loadWorldClockWeather(nextClock);
  } catch (error) {
    elements.worldClockStatus.textContent = error instanceof Error
      ? error.message
      : "La ville n’a pas pu être localisée. Réessaie.";
  } finally {
    submit.disabled = false;
  }
}

function handleWorldClockGridClick(event) {
  const button = event.target instanceof Element ? event.target.closest("[data-remove-world-clock]") : null;
  if (!button) return;
  const index = worldClocks.findIndex((clock) => clock.id === button.dataset.removeWorldClock);
  if (index < 0) return;
  const [removed] = worldClocks.splice(index, 1);
  if (!saveWorldClocks()) {
    worldClocks.splice(index, 0, removed);
    renderWorldClocks();
    return;
  }
  renderWorldClocks();
  elements.worldClockStatus.textContent = `${removed.city} a été retirée de tes horloges.`;
}

function scrollToElement(element, focusTarget = null) {
  element.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
  if (focusTarget) window.setTimeout(() => focusTarget.focus(), 350);
}

function filterListingsFromStat(status) {
  setRegion("all");
  activeFilter = status;
  elements.search.value = "";
  renderList();
  closeFilterMenu();
  scrollToElement(document.querySelector("#logements"));
}

function handleStatAction(action) {
  if (action === "homes") {
    filterListingsFromStat("all");
    return;
  }
  if (action === "applications") {
    filterListingsFromStat("application");
    return;
  }
  if (action === "visits") {
    const today = todayISO();
    const nextVisit = calendar.events
      .filter((event) => event.kind === "visit" && !event.done && event.date >= today)
      .sort((first, second) => first.date.localeCompare(second.date))[0];
    if (nextVisit) {
      if (nextVisit.listingId && listings.some((listing) => listing.id === nextVisit.listingId)) {
        setSelected(nextVisit.listingId);
      }
      scrollToElement(elements.eventTimeline, elements.eventTimeline.querySelector('[data-event-kind="visit"]:not(.done) [data-event-toggle]'));
      return;
    }
    if (listings.some((listing) => listing.status === "visit")) {
      filterListingsFromStat("visit");
      return;
    }
    scrollToElement(elements.eventForm, elements.eventForm.elements.title);
    return;
  }
  if (action === "horizon") {
    scrollToElement(document.querySelector("#calendrier"), elements.targetDate);
  }
}

function updateSortButton() {
  const button = elements.sortMenuButton;
  const label = sortNewestFirst ? "Plus récentes d’abord" : "Plus anciennes d’abord";
  button.setAttribute("aria-label", `Tri par date : ${label}. Cliquer pour inverser`);
  button.setAttribute("aria-pressed", String(sortNewestFirst));
  elements.sortMenu.querySelectorAll("[data-sort-order]").forEach((option) => {
    option.classList.toggle("selected", option.dataset.sortOrder === (sortNewestFirst ? "newest" : "oldest"));
  });
}

function updateFilterMenuSelection() {
  document.querySelectorAll(".filter-chip").forEach((button) => {
    const selected = button.dataset.statusFilter === activeFilter;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  elements.filterMenuButton.classList.toggle("has-filter", activeFilter !== "all");
}

function closeFilterMenu() {
  elements.filterRow.hidden = true;
  elements.filterMenuButton.setAttribute("aria-expanded", "false");
  elements.filterMenuButton.setAttribute("aria-label", "Afficher les filtres");
}

function closeSortMenu() {
  elements.sortMenu.hidden = true;
  elements.sortMenuButton.setAttribute("aria-expanded", "false");
}

function renderList() {
  const visible = visibleListings();
  if (!visible.length) {
    const hasFilters = listings.length > 0;
    elements.list.innerHTML = `
      <div class="empty-list">
        <span class="empty-illustration" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /><path d="M12 3v3" /></svg>
        </span>
        <strong>${hasFilters ? "Aucun résultat" : "Aucune piste"}</strong>
      </div>`;
  } else {
    elements.list.innerHTML = visible.map((listing) => `
      <article class="listing-card ${selectedId === listing.id ? "active" : ""}" data-listing-id="${safeText(listing.id)}" tabindex="0" aria-label="${safeText(listing.title)}, ${safeText(listing.city || listing.country)}">
        <div class="listing-card-head">
          <span class="listing-thumb" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></svg>
          </span>
          <span class="listing-title-wrap"><span class="listing-title">${safeText(listing.title)}</span><span class="listing-location">${safeText([listing.city, listing.country].filter(Boolean).join(", ") || listing.address)}</span></span>
          <button type="button" class="favorite-toggle ${listing.favorite ? "active" : ""}" data-favorite-id="${safeText(listing.id)}" aria-label="${listing.favorite ? "Retirer des favoris" : "Ajouter aux favoris"}">${listing.favorite ? "♥" : "♡"}</button>
        </div>
        <div class="listing-meta"><span class="listing-rent">${safeText(formatPrice(listing.rent, listing.currency))}<small>${Number(listing.rent) > 0 ? " / mois" : ""}</small></span><span class="status-badge status-${safeText(listing.status)}">${safeText(STATUS[listing.status] || STATUS.saved)}</span></div>
      </article>`).join("");
  }
  renderStats();
  updateSortButton();
  updateFilterMenuSelection();
  updateMarkers();
}

function renderDetail() {
  const listing = listings.find((item) => item.id === selectedId);
  if (!listing) {
    elements.detail.innerHTML = `
      <div class="detail-empty">
        <div class="detail-orbit" aria-hidden="true"><span class="orbit-ring"></span><span class="orbit-ring two"></span><span class="detail-house"><svg viewBox="0 0 40 40"><path d="m6 18 14-11 14 11v15H23v-9h-6v9H6z" /><path d="M3 19 20 5l17 14" /><circle cx="30" cy="12" r="3" /></svg></span></div>
        <h3>Aucun logement sélectionné</h3>
        <button type="button" class="detail-action" data-open-modal>+ Ajouter ma première piste</button>
      </div>`;
    return;
  }

  const statusOptions = Object.entries(STATUS).map(([key, label]) => `<option value="${key}" ${listing.status === key ? "selected" : ""}>${safeText(label)}</option>`).join("");
  const photoSources = getListingPhotos(listing);
  const photoGallery = photoSources.length ? `
    <div class="photo-gallery" role="group" aria-label="Galerie de photos de ${safeText(listing.title)}">
      ${photoSources.map((photo, index) => `
        <button type="button" class="photo-gallery-thumb" data-photo-preview data-photo-preview-caption="Photo ${index + 1} de ${safeText(listing.title)}" data-gallery-photo-index="${index}" aria-label="Agrandir la photo ${index + 1} de ${safeText(listing.title)}">
          <img src="${safeText(photo)}" alt="" loading="lazy" referrerpolicy="no-referrer" />
        </button>
      `).join("")}
    </div>
  ` : `
    <div class="photo-gallery-empty">
      <span class="photo-gallery-empty-icon" aria-hidden="true">⌂</span>
      <span>Aucune photo dans cette fiche pour le moment.</span>
    </div>`;
  const messageTemplates = profile.templates.map((template) => `
    <option value="${safeText(template.id)}">${safeText(template.name)}</option>
  `).join("");
  const initialMessage = profile.templates[0] ? fillMessageTemplate(profile.templates[0].body, listing) : "";
  elements.detail.innerHTML = `
    <div class="detail-full">
      ${photoGallery}
      <div class="detail-tag-row"><span class="detail-type">${safeText(listing.type || "Logement")} · Ajouté le ${new Date(listing.createdAt).toLocaleDateString("fr-FR")}</span><span class="status-badge status-${safeText(listing.status)}">${safeText(STATUS[listing.status] || STATUS.saved)}</span></div>
      <h3 class="detail-title">${safeText(listing.title)}</h3>
      <div class="detail-address"><svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg><span>${safeText(listing.address)}</span></div>
      <div class="detail-rent">${safeText(formatPrice(listing.rent, listing.currency))}<small>${Number(listing.rent) > 0 ? " / mois" : ""}</small></div>
      <div class="detail-controls">
        <select data-status-id="${safeText(listing.id)}" aria-label="Modifier le statut">${statusOptions}</select>
        <button type="button" class="detail-edit" data-edit-id="${safeText(listing.id)}" aria-label="Modifier ${safeText(listing.title)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5 5 5M4 20l4.3-.9L19 8.4 15.6 5 4.9 15.7 4 20Z" /></svg>
        </button>
        <button type="button" class="detail-heart ${listing.favorite ? "active" : ""}" data-favorite-id="${safeText(listing.id)}" aria-label="${listing.favorite ? "Retirer des favoris" : "Ajouter aux favoris"}">${listing.favorite ? "♥" : "♡"}</button>
        <button type="button" class="detail-delete" data-delete-id="${safeText(listing.id)}" aria-label="Supprimer ce logement">×</button>
      </div>
      ${listing.notes ? `<p class="detail-notes">${safeText(listing.notes)}</p>` : ""}
      <a class="detail-link ${listing.url ? "" : "disabled"}" ${listing.url ? `href="${safeText(listing.url)}" target="_blank" rel="noopener noreferrer"` : "aria-disabled=\"true\""}>${listing.url ? "Ouvrir l’annonce ↗" : "Aucun lien ajouté"}</a>
      <div class="listing-message-tools">
        <label for="listing-message-template">Un petit mot à préparer</label>
        <div class="listing-message-actions">
          <select id="listing-message-template" aria-label="Choisir un modèle de message">${messageTemplates}</select>
          <button type="button" class="secondary-button" data-copy-listing-message="${safeText(listing.id)}">Copier le message</button>
        </div>
        <textarea class="listing-message-preview" data-message-preview rows="5" aria-label="Relire ou modifier le message préparé">${safeText(initialMessage)}</textarea>
        <p class="listing-message-status" id="listing-message-status" role="status" aria-live="polite"></p>
      </div>
    </div>`;
}

function fillMessageTemplate(template, listing) {
  const values = {
    prenom: profile.firstName,
    nom: profile.lastName,
    email: profile.email,
    telephone: profile.phone,
    social: safeHttpUrl(profile.socialLink),
    date: formatCalendarDate(calendar.targetDate),
    annonce: listing.title,
    ville: [listing.city, listing.country].filter(Boolean).join(", "),
    loyer: Number(listing.rent) > 0 ? formatPrice(listing.rent, listing.currency) : "",
    lien: safeHttpUrl(listing.url),
  };
  return String(template || "").replace(/\{\{\s*([a-z]+)\s*\}\}/gi, (_match, key) => values[key.toLowerCase()] || "");
}

function renderAll() {
  renderList();
  renderDetail();
}

function todayISO(value = new Date()) {
  const today = new Date(value.getTime());
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().slice(0, 10);
}

function dateAtNoon(value) {
  return new Date(`${value}T12:00:00`);
}

function formatCalendarDate(value) {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(dateAtNoon(value));
}

function addDays(value, days) {
  const date = new Date(`${value}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function fullMonthsBetween(startValue, endValue) {
  const start = new Date(`${startValue}T00:00:00Z`);
  const end = new Date(`${endValue}T00:00:00Z`);
  let months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + end.getUTCMonth() - start.getUTCMonth();
  if (end.getUTCDate() < start.getUTCDate()) months -= 1;
  return Math.max(0, months);
}

function renderEventTimeline() {
  const today = todayISO();
  const events = [...calendar.events].sort((a, b) => a.date.localeCompare(b.date));
  if (!events.length) {
    calendarEventsExpanded = false;
    elements.eventTimelineToggle.hidden = true;
    elements.eventTimeline.innerHTML = `
      <div class="timeline-empty">
        <span aria-hidden="true">✦</span>
        <strong>Ton fil d’étapes est à écrire</strong>
        <p>Les visites, relances et jalons que tu ajoutes apparaîtront ici, dans l’ordre des dates.</p>
      </div>`;
    return;
  }
  const hiddenEventCount = Math.max(0, events.length - CALENDAR_EVENTS_PREVIEW_COUNT);
  elements.eventTimelineToggle.hidden = hiddenEventCount === 0;
  elements.eventTimelineToggle.textContent = calendarEventsExpanded
    ? "Réduire la frise"
    : `Afficher les ${hiddenEventCount} autres étapes`;
  elements.eventTimelineToggle.setAttribute("aria-expanded", String(calendarEventsExpanded));
  elements.eventTimeline.innerHTML = `
    <ol class="suggested-list calendar-event-timeline">${events.map((event, index) => {
      const listing = listings.find((item) => item.id === event.listingId);
      const eventDate = event.date === today ? "Aujourd’hui" : event.date < today ? `Passé · ${formatCalendarDate(event.date)}` : formatCalendarDate(event.date);
      const listingDetails = listing
        ? [listing.title, [listing.city, listing.country].filter(Boolean).join(", "), Number(listing.rent) > 0 ? formatPrice(listing.rent, listing.currency) : ""].filter(Boolean).join(" · ")
        : "";
      const googleUrl = googleCalendarUrl({
        title: event.title,
        date: event.date,
        description: eventDescription(event, listing),
        location: listing?.address || "",
      });
      return `
        <li class="calendar-timeline-event ${event.done ? "done" : ""}" data-event-id="${safeText(event.id)}" data-event-kind="${safeText(event.kind)}" data-event-date="${safeText(event.date)}" ${!calendarEventsExpanded && index >= CALENDAR_EVENTS_PREVIEW_COUNT ? "hidden" : ""}>
          <span class="timeline-dot timeline-dot-${safeText(event.kind)}" aria-hidden="true"></span>
          <div class="calendar-timeline-copy">
            <span class="suggested-date">${eventDate} · ${EVENT_KINDS[event.kind]}</span>
            <strong>${safeText(event.title)}</strong>
            ${event.notes ? `<p>${safeText(event.notes)}</p>` : ""}
            ${listing ? `<span class="timeline-listing">${safeText(listingDetails)}</span>` : ""}
          </div>
          <div class="calendar-timeline-actions">
            <button type="button" class="event-check" data-event-toggle="${safeText(event.id)}" aria-label="${event.done ? "Réactiver" : "Marquer comme fait"} : ${safeText(event.title)}" aria-pressed="${event.done}">${event.done ? "✓" : ""}</button>
            <a class="event-google-link" href="${safeText(googleUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Ajouter ${safeText(event.title)} à Google Agenda">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v3m10-3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v13H4V7a2 2 0 0 1 2-2Z" /></svg>
            </a>
            <button type="button" class="event-remove" data-event-delete="${safeText(event.id)}" aria-label="Supprimer ${safeText(event.title)}">×</button>
          </div>
        </li>`;
    }).join("")}</ol>
  `;
}

function renderChecklist() {
  const doneCount = calendar.tasks.filter((task) => task.done).length;
  const taskCount = calendar.tasks.length;
  const progress = taskCount ? Math.round((doneCount / taskCount) * 100) : 0;
  elements.checklistProgress.textContent = `${doneCount} / ${taskCount}`;
  elements.checklistProgressFill.style.width = `${progress}%`;
  elements.checklistProgressTrack.setAttribute("aria-valuemax", String(taskCount || 1));
  elements.checklistProgressTrack.setAttribute("aria-valuenow", String(doneCount));
  elements.checklistEncouragement.textContent = !taskCount
    ? "Ajoute une première petite étape quand tu veux."
    : progress === 100
      ? "Tout est prêt pour le grand départ !"
      : doneCount
        ? "Chaque petite case te rapproche de ton prochain nid."
        : "À ton rythme, chaque petit pas compte.";
  if (!calendar.tasks.length) {
    preparationTasksExpanded = false;
    elements.checklistToggle.hidden = true;
    elements.checklist.innerHTML = "";
    return;
  }
  const hiddenTaskCount = Math.max(0, taskCount - PREPARATION_TASKS_PREVIEW_COUNT);
  elements.checklistToggle.hidden = hiddenTaskCount === 0;
  elements.checklistToggle.textContent = preparationTasksExpanded
    ? "Réduire la liste"
    : `Afficher les ${hiddenTaskCount} autres préparatifs`;
  elements.checklistToggle.setAttribute("aria-expanded", String(preparationTasksExpanded));
  elements.checklist.innerHTML = calendar.tasks.map((task, index) => `
    <label class="checklist-item ${task.done ? "done" : ""}" ${!preparationTasksExpanded && index >= PREPARATION_TASKS_PREVIEW_COUNT ? "hidden" : ""}>
      <input type="checkbox" data-task-toggle="${safeText(task.id)}" ${task.done ? "checked" : ""} />
      <span class="checkmark" aria-hidden="true"></span>
      <span>${safeText(task.title)}</span>
      ${task.starter ? "" : `<button type="button" class="task-remove" data-task-delete="${safeText(task.id)}" aria-label="Supprimer ${safeText(task.title)}">×</button>`}
    </label>
  `).join("");
}

function renderCalendar() {
  renderStats();
  elements.targetDate.value = calendar.targetDate;
  renderCountdown();
  document.querySelector("#stat-deadline").textContent = formatCalendarDate(calendar.targetDate);
  elements.eventListing.innerHTML = `<option value="">Pas de logement associé</option>${listings.map((listing) => `
    <option value="${safeText(listing.id)}">${safeText(listing.title)} · ${safeText(listing.city || listing.country || listing.address)}</option>
  `).join("")}`;
  const selectedShareListing = listings.find((listing) => listing.id === shareListingId)
    || listings.find((listing) => listing.id === selectedId)
    || listings[0];
  elements.shareListingSelector.innerHTML = `<option value="">Aucune annonce</option>${listings.map((listing) => `
    <option value="${safeText(listing.id)}">${safeText(listing.title)} · ${safeText([listing.city, listing.country].filter(Boolean).join(", ") || listing.address)}</option>
  `).join("")}`;
  shareListingId = selectedShareListing?.id || "";
  elements.shareListingSelector.value = shareListingId;
  elements.googleCalendarTarget.href = googleCalendarUrl({
    title: "Jour J · Nid’Ailleurs",
    date: calendar.targetDate,
    description: "Ma date cible de déménagement avec Nid’Ailleurs.",
  });
  renderEventTimeline();
  renderChecklist();
}

function animateCountdownUnit(element, didChange) {
  if (!didChange) return;
  element.classList.remove("is-changing");
  void element.offsetWidth;
  element.classList.add("is-changing");
  window.setTimeout(() => element.classList.remove("is-changing"), 650);
}

function renderCountdown() {
  const now = new Date();
  const today = todayISO(now);
  const [year, month, day] = calendar.targetDate.split("-").map(Number);
  const targetTime = new Date(year, month - 1, day).getTime();
  const remainingMs = Math.max(0, targetTime - now.getTime());
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts = { days, hours, minutes, seconds };
  if (previousCountdownParts) {
    animateCountdownUnit(elements.countdownLiveDays.closest(".countdown-unit"), days !== previousCountdownParts.days);
    animateCountdownUnit(elements.countdownLiveHours.closest(".countdown-unit"), hours !== previousCountdownParts.hours);
    animateCountdownUnit(elements.countdownLiveMinutes.closest(".countdown-unit"), minutes !== previousCountdownParts.minutes);
    animateCountdownUnit(elements.countdownLiveSeconds.closest(".countdown-unit"), seconds !== previousCountdownParts.seconds);
  }
  previousCountdownParts = parts;

  elements.countdownMonths.textContent = fullMonthsBetween(today, calendar.targetDate);
  elements.countdownWeeks.textContent = Math.floor(days / 7);
  elements.countdownDays.textContent = days;
  elements.countdownLiveDays.textContent = days;
  elements.countdownLiveHours.textContent = String(hours).padStart(2, "0");
  elements.countdownLiveMinutes.textContent = String(minutes).padStart(2, "0");
  elements.countdownLiveSeconds.textContent = String(seconds).padStart(2, "0");
  elements.countdownMessage.textContent = remainingMs > 0
    ? ""
    : calendar.targetDate < today ? "Ta date cible est passée. Tu peux en choisir une nouvelle." : "Le grand jour est arrivé !";

  const ringLength = 2 * Math.PI * 48;
  elements.countdownSecondRing.style.strokeDasharray = `${ringLength}`;
  elements.countdownSecondRing.style.strokeDashoffset = `${ringLength * (1 - seconds / 60)}`;
}

function tickCountdown() {
  renderCountdown();
  const currentDate = todayISO();
  if (currentDate !== lastRoadmapDate) {
    lastRoadmapDate = currentDate;
    renderEventTimeline();
  }
  window.setTimeout(tickCountdown, 1000 - (Date.now() % 1000));
}

function applyColorTheme(theme) {
  const isDark = theme === "dark";
  document.body.dataset.theme = isDark ? "dark" : "light";
  elements.themeToggle.setAttribute("aria-pressed", String(isDark));
  elements.themeToggle.setAttribute("aria-label", `Activer le thème ${isDark ? "clair" : "sombre"}`);
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#171126" : "#f3efff";
}

function loadColorTheme() {
  try {
    applyColorTheme(readStoredValue(COLOR_THEME_KEY, LEGACY_STORAGE_KEYS.colorTheme) === "light" ? "light" : "dark");
  } catch {
    applyColorTheme("light");
    elements.themeStatus.textContent = "Le thème clair est actif, mais ce navigateur ne peut pas mémoriser ton choix.";
  }
}

function updateBackToTop() {
  elements.backToTop.classList.toggle("visible", window.scrollY > 420);
}

function updateMarkers() {
  renderFlatMapMarkers();
  renderStreetMarkers();
  if (!globe) return;
  const data = listings.map((listing) => ({ ...listing, lat: Number(listing.lat), lng: Number(listing.lng) }));
  globe.pointsData(data)
    .pointColor((point) => point.favorite ? "#f18198" : point.status === "accepted" ? "#4eb99a" : "#5975ed")
    .pointRadius((point) => point.id === selectedId ? 0.62 : 0.43)
    .pointAltitude((point) => point.id === selectedId ? 0.07 : 0.035);
}

function projectFlatMapPoint(lng, lat) {
  const clampedLatitude = Math.max(-FLAT_MAP_LATITUDE_LIMIT, Math.min(FLAT_MAP_LATITUDE_LIMIT, lat));
  return {
    x: ((lng + 180) / 360) * FLAT_MAP_WIDTH,
    y: ((FLAT_MAP_LATITUDE_LIMIT - clampedLatitude) / (FLAT_MAP_LATITUDE_LIMIT * 2)) * FLAT_MAP_HEIGHT,
  };
}

function ringsForCountry(country) {
  const geometry = country.geometry;
  if (geometry?.type === "Polygon") return geometry.coordinates;
  if (geometry?.type === "MultiPolygon") return geometry.coordinates.flat();
  return [];
}

function flatMapRingPath(ring) {
  let path = "";
  let segment = "";
  let previousLongitude = null;
  ring.forEach(([longitude, latitude]) => {
    const point = projectFlatMapPoint(longitude, latitude);
    if (previousLongitude !== null && Math.abs(longitude - previousLongitude) > 180) {
      path += `${segment} `;
      segment = "";
    }
    segment += `${segment ? "L" : "M"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
    previousLongitude = longitude;
  });
  return `${path}${segment}`;
}

function renderFlatMapCountries() {
  elements.flatMapCountries.innerHTML = countries.map((country) => {
    const path = ringsForCountry(country).map(flatMapRingPath).join(" ");
    return path ? `<path class="flat-country" d="${path}" />` : "";
  }).join("");
}

function renderFlatMapMarkers() {
  elements.flatMapMarkers.innerHTML = listings.map((listing) => {
    const point = projectFlatMapPoint(Number(listing.lng), Number(listing.lat));
    const location = [listing.city, listing.country].filter(Boolean).join(", ");
    const label = safeText([listing.title, location].filter(Boolean).join(" — "));
    const markerStyle = listing.favorite ? "favorite" : listing.status === "accepted" ? "accepted" : "default";
    return `<button type="button" class="flat-map-marker marker-${markerStyle} ${selectedId === listing.id ? "selected" : ""}" data-flat-listing-id="${safeText(listing.id)}" style="left:${(point.x / FLAT_MAP_WIDTH) * 100}%;top:${(point.y / FLAT_MAP_HEIGHT) * 100}%" aria-label="${label}"></button>`;
  }).join("");
}

function renderStreetMarkers() {
  if (!streetMapMarkers || !window.L) return;
  streetMapMarkers.clearLayers();
  listings.forEach((listing) => {
    const color = listing.favorite ? "#e77e9c" : listing.status === "accepted" ? "#42a98b" : "#596fda";
    const marker = window.L.circleMarker([Number(listing.lat), Number(listing.lng)], {
      radius: listing.id === selectedId ? 10 : 8,
      className: `street-map-marker ${listing.favorite ? "marker-favorite" : listing.status === "accepted" ? "marker-accepted" : ""} ${listing.id === selectedId ? "is-selected" : ""}`,
      color: "#fff",
      weight: 3,
      fillColor: color,
      fillOpacity: 1,
      keyboard: true,
      alt: listing.title,
    });
    marker.on("mouseover", () => renderMapTooltip(listing));
    marker.on("mouseout", scheduleMapTooltipHide);
    marker.on("click", () => openListingFromMap(listing.id));
    marker.on("add", () => {
      const element = marker.getElement();
      if (element) {
        element.setAttribute("role", "button");
        element.setAttribute("tabindex", "0");
        element.setAttribute("aria-label", `${listing.title}, ${[listing.city, listing.country].filter(Boolean).join(", ")}`);
        element.addEventListener("keydown", (event) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          openListingFromMap(listing.id);
        });
      }
    });
    streetMapMarkers.addLayer(marker);
  });
}

function initStreetMap() {
  if (!window.L) {
    elements.streetMapModeButton.disabled = true;
    return;
  }
  streetMap = window.L.map("street-map", {
    attributionControl: true,
    zoomControl: false,
    minZoom: 2,
    maxZoom: 19,
    worldCopyJump: true,
  }).setView([MAP_VIEWS.all.lat, MAP_VIEWS.all.lng], 2);
  streetMap.attributionControl.setPosition("bottomleft");
  window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>',
  }).addTo(streetMap);
  streetMapMarkers = window.L.layerGroup().addTo(streetMap);
  streetMap.on("zoomend", updateMapZoomButtons);
  elements.streetMapModeButton.disabled = false;
  renderStreetMarkers();
  updateMapZoomButtons();
}

function updateMapZoomButtons() {
  if (activeMapMode === "street" && streetMap) {
    elements.mapZoomIn.disabled = streetMap.getZoom() >= streetMap.getMaxZoom();
    elements.mapZoomOut.disabled = streetMap.getZoom() <= streetMap.getMinZoom();
    return;
  }
  const isFlatMode = activeMapMode === "flat" || activeMapMode === "tilted";
  elements.mapZoomIn.disabled = isFlatMode && flatMapScale >= FLAT_MAP_MAX_SCALE;
  elements.mapZoomOut.disabled = isFlatMode && flatMapScale <= FLAT_MAP_MIN_SCALE;
}

function setFlatMapOffset(offsetX, offsetY) {
  const surface = elements.flatMapSurface;
  const baseScale = activeMapMode === "tilted" ? 1.15 : 1;
  const visibleScale = baseScale * flatMapScale;
  const maxOffsetX = surface.clientWidth * (Math.max(0, visibleScale - 1) / 2 + 0.04);
  const maxOffsetY = surface.clientHeight * (Math.max(0, visibleScale - 1) / 2 + 0.05);
  flatMapOffsetX = Math.min(maxOffsetX, Math.max(-maxOffsetX, offsetX));
  flatMapOffsetY = Math.min(maxOffsetY, Math.max(-maxOffsetY, offsetY));
  const plane = surface.querySelector(".flat-map-plane");
  plane.style.setProperty("--map-offset-x", `${flatMapOffsetX.toFixed(1)}px`);
  plane.style.setProperty("--map-offset-y", `${flatMapOffsetY.toFixed(1)}px`);
}

function setFlatMapScale(scale) {
  flatMapScale = Math.min(FLAT_MAP_MAX_SCALE, Math.max(FLAT_MAP_MIN_SCALE, scale));
  document.querySelector(".flat-map-plane").style.setProperty("--map-zoom", flatMapScale.toFixed(2));
  setFlatMapOffset(flatMapOffsetX, flatMapOffsetY);
  updateMapZoomButtons();
}

function focusFlatMapAt(lat, lng, scale) {
  setFlatMapScale(scale);
  const point = projectFlatMapPoint(lng, lat);
  const baseScale = activeMapMode === "tilted" ? 1.15 : 1;
  const visibleScale = baseScale * flatMapScale;
  const mapWidth = elements.flatMapSurface.clientWidth * 1.08;
  const mapHeight = elements.flatMapSurface.clientHeight * 0.9;
  setFlatMapOffset(
    -((point.x / FLAT_MAP_WIDTH) - 0.5) * mapWidth * visibleScale,
    -((point.y / FLAT_MAP_HEIGHT) - 0.5) * mapHeight * visibleScale,
  );
}

function focusFlatMapRegion(region) {
  const view = MAP_VIEWS[region] || MAP_VIEWS.all;
  focusFlatMapAt(view.lat, view.lng, view.flatScale);
}

function focusStreetMapRegion(region) {
  if (!streetMap) return;
  const view = MAP_VIEWS[region] || MAP_VIEWS.all;
  streetMap.invalidateSize({ pan: false });
  streetMap.fitBounds(view.bounds, {
    padding: [36, 36],
    maxZoom: region === "all" ? 3 : undefined,
    animate: true,
  });
  updateMapZoomButtons();
}

function focusMapOnListing(listing) {
  if (activeMapMode === "globe" && globe) {
    globe.pointOfView({ lat: listing.lat, lng: listing.lng, altitude: 0.18 }, 900);
  } else if (activeMapMode === "street" && streetMap) {
    streetMap.setView([listing.lat, listing.lng], 16, { animate: true });
    updateMapZoomButtons();
  } else if (activeMapMode === "flat" || activeMapMode === "tilted") {
    focusFlatMapAt(listing.lat, listing.lng, FLAT_MAP_LISTING_SCALE);
  }
}

function zoomMap(direction) {
  if (activeMapMode === "globe") {
    if (!globe) return;
    const controls = globe.controls();
    if (direction > 0) controls.dollyOut(1.2);
    else controls.dollyIn(1.2);
    controls.update();
    return;
  }
  if (activeMapMode === "street" && streetMap) {
    if (direction > 0) streetMap.zoomIn(1);
    else streetMap.zoomOut(1);
    updateMapZoomButtons();
    return;
  }
  setFlatMapScale(flatMapScale * (direction > 0 ? 1.2 : 1 / 1.2));
}

function flatMapPointerPosition(event) {
  const bounds = elements.flatMapSurface.getBoundingClientRect();
  return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
}

function resetFlatMapGesture() {
  const points = [...flatMapPointers.values()];
  if (points.length >= 2) {
    const [first, second] = points;
    flatMapGesture = {
      type: "pinch",
      startDistance: Math.hypot(second.x - first.x, second.y - first.y),
      startScale: flatMapScale,
      startOffsetX: flatMapOffsetX,
      startOffsetY: flatMapOffsetY,
      startMidpoint: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
    };
  } else if (points.length === 1) {
    flatMapGesture = {
      type: "pan",
      startX: points[0].x,
      startY: points[0].y,
      startOffsetX: flatMapOffsetX,
      startOffsetY: flatMapOffsetY,
    };
  } else {
    flatMapGesture = null;
    elements.flatMapSurface.classList.remove("is-gesturing");
  }
}

function handleFlatMapPointerDown(event) {
  if (event.button !== 0 || event.target.closest("[data-flat-listing-id]")) return;
  event.preventDefault();
  elements.flatMapSurface.setPointerCapture(event.pointerId);
  flatMapPointers.set(event.pointerId, flatMapPointerPosition(event));
  elements.flatMapSurface.classList.add("is-gesturing");
  resetFlatMapGesture();
}

function handleFlatMapPointerMove(event) {
  if (!flatMapPointers.has(event.pointerId)) return;
  event.preventDefault();
  flatMapPointers.set(event.pointerId, flatMapPointerPosition(event));
  const points = [...flatMapPointers.values()];
  if (!flatMapGesture) return;
  if (points.length >= 2 && flatMapGesture.type === "pinch") {
    const [first, second] = points;
    const distance = Math.hypot(second.x - first.x, second.y - first.y);
    const midpoint = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
    const scale = flatMapGesture.startScale * (distance / Math.max(1, flatMapGesture.startDistance));
    const centerX = elements.flatMapSurface.clientWidth / 2;
    const centerY = elements.flatMapSurface.clientHeight / 2;
    const worldX = (flatMapGesture.startMidpoint.x - centerX - flatMapGesture.startOffsetX) / flatMapGesture.startScale;
    const worldY = (flatMapGesture.startMidpoint.y - centerY - flatMapGesture.startOffsetY) / flatMapGesture.startScale;
    setFlatMapScale(scale);
    setFlatMapOffset(
      midpoint.x - centerX - worldX * flatMapScale,
      midpoint.y - centerY - worldY * flatMapScale,
    );
    return;
  }
  if (points.length === 1 && flatMapGesture.type === "pan") {
    setFlatMapOffset(
      flatMapGesture.startOffsetX + points[0].x - flatMapGesture.startX,
      flatMapGesture.startOffsetY + points[0].y - flatMapGesture.startY,
    );
  }
}

function handleFlatMapPointerEnd(event) {
  if (!flatMapPointers.has(event.pointerId)) return;
  flatMapPointers.delete(event.pointerId);
  resetFlatMapGesture();
}

function setMapMode(mode) {
  if (!["globe", "flat", "tilted", "street"].includes(mode) || (mode === "street" && !streetMap)) return;
  window.clearTimeout(tooltipHideTimer);
  elements.tooltip.style.display = "none";
  activeMapMode = mode;
  const isGlobe = mode === "globe";
  const isStreet = mode === "street";
  elements.globeViz.hidden = !isGlobe;
  elements.flatMapSurface.hidden = isGlobe || isStreet;
  elements.streetMapSurface.hidden = !isStreet;
  elements.flatMapSurface.dataset.projection = mode === "tilted" ? "tilted" : "flat";
  if (mode === "flat" || mode === "tilted") setFlatMapScale(flatMapScale);
  document.querySelectorAll("[data-map-mode]").forEach((button) => {
    const selected = button.dataset.mapMode === mode;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  if (isGlobe && globe) {
    const wrap = document.querySelector(".globe-wrap");
    const view = MAP_VIEWS[activeRegion] || MAP_VIEWS.all;
    window.requestAnimationFrame(() => {
      globe.width(wrap.clientWidth).height(wrap.clientHeight);
      globe.pointOfView({ lat: view.lat, lng: view.lng, altitude: view.altitude }, 500);
    });
  } else if (isStreet && streetMap) {
    window.requestAnimationFrame(() => {
      streetMap.invalidateSize();
      focusStreetMapRegion(activeRegion);
    });
  } else {
    focusFlatMapRegion(activeRegion);
  }
}

function setSelected(id, focusMarker = true) {
  selectedId = id;
  renderAll();
  const listing = listings.find((item) => item.id === id);
  if (focusMarker && listing) focusMapOnListing(listing);
}

function setRegion(region) {
  activeRegion = region;
  document.querySelectorAll(".region-pill").forEach((button) => button.classList.toggle("active", button.dataset.region === region));
  renderList();
  if (activeMapMode === "globe" && globe) {
    const view = MAP_VIEWS[region] || MAP_VIEWS.all;
    globe.pointOfView({ lat: view.lat, lng: view.lng, altitude: view.altitude }, 900);
  } else if (activeMapMode === "street") focusStreetMapRegion(region);
  else focusFlatMapRegion(region);
}

function openListingFromMap(id) {
  if (!listings.some((listing) => listing.id === id)) return;
  window.clearTimeout(tooltipHideTimer);
  elements.tooltip.style.display = "none";
  setSelected(id, true);
  document.querySelector("#details-panel").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "center",
  });
}

function updateGlobeRotationButton() {
  const button = elements.globeRotationButton;
  button.disabled = !globe;
  button.setAttribute("aria-pressed", String(globeRotationPaused));
  button.setAttribute("aria-label", globeRotationPaused ? "Relancer la rotation du globe" : "Mettre le globe en pause");
  button.setAttribute("aria-label", globeRotationPaused ? "Relancer la rotation du globe" : "Mettre le globe en pause");
  button.innerHTML = globeRotationPaused
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z" /></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14" /></svg>';
}

function scheduleMapTooltipHide() {
  window.clearTimeout(tooltipHideTimer);
  tooltipHideTimer = window.setTimeout(() => {
    elements.tooltip.style.display = "none";
  }, 1200);
}

function renderMapTooltip(point) {
  window.clearTimeout(tooltipHideTimer);
  if (!point) {
    scheduleMapTooltipHide();
    return;
  }
  const listing = listings.find((item) => item.id === point.id);
  if (!listing) {
    elements.tooltip.style.display = "none";
    return;
  }
  const photos = getListingPhotos(listing);
  const photo = photos[0] || "";
  const location = [listing.city, listing.country].filter(Boolean).join(", ");
  elements.tooltip.innerHTML = `
    <button type="button" class="map-tooltip-card" data-map-tooltip-listing="${safeText(listing.id)}" aria-label="Ouvrir la fiche de ${safeText(listing.title)}">
      <span class="map-tooltip-photo">${photo
        ? `<img src="${safeText(photo)}" alt="" loading="lazy" referrerpolicy="no-referrer" />`
        : '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="m6 18 14-11 14 11v15H23v-9h-6v9H6z" /><path d="M3 19 20 5l17 14" /></svg>'}</span>
      <span class="map-tooltip-copy">
        <strong>${safeText(listing.title)}</strong>
        <span>${safeText(location || listing.address)}</span>
        <span class="map-tooltip-meta">${safeText(formatPrice(listing.rent, listing.currency))} · ${safeText(STATUS[listing.status] || STATUS.saved)}</span>
        <span class="map-tooltip-action">Ouvrir la fiche <span aria-hidden="true">↗</span></span>
      </span>
    </button>`;
  elements.tooltip.style.display = "block";
}

function showFormError(message) {
  elements.error.textContent = message;
  elements.error.classList.toggle("visible", Boolean(message));
}

function openModal(listingToEdit = null) {
  editingListingId = listingToEdit?.id || null;
  const isEditing = Boolean(editingListingId);
  photoImportToken += 1;
  photoImportInProgress = false;
  elements.saveButton.disabled = false;
  editorPhotos = listingToEdit ? getListingPhotos(listingToEdit) : [];
  elements.error.textContent = "";
  elements.error.classList.remove("visible");
  elements.form.reset();
  elements.form.elements.address.readOnly = false;
  window.clearTimeout(addressLookupTimer);
  addressLookupToken += 1;
  addressSearchResults = [];
  selectedGeocode = listingToEdit ? {
    lat: Number(listingToEdit.lat),
    lng: Number(listingToEdit.lng),
    city: listingToEdit.city || "",
    country: listingToEdit.country || "",
    countryCode: listingToEdit.countryCode || "",
    displayName: listingToEdit.address || "",
  } : null;
  selectedGeocodeAddress = listingToEdit?.address || "";
  elements.addressSuggestions.innerHTML = "";
  hideAddressSuggestions();
  elements.addressStatus.textContent = listingToEdit
    ? `Repère actuel : ${[listingToEdit.city, listingToEdit.country].filter(Boolean).join(", ") || listingToEdit.address}.`
    : "Saisis un lieu, puis choisis le bon résultat pour confirmer le repère.";
  document.querySelector("#modal-kicker").textContent = isEditing ? "MODIFIER LA PISTE" : "UNE NOUVELLE PISTE ?";
  document.querySelector("#modal-title").textContent = isEditing ? "Modifier un logement" : "Ajouter un logement";
  document.querySelector("#modal-description").textContent = isEditing
    ? "Modifie les informations du logement."
    : "Ajoute l’adresse de l’annonce : on la placera sur le globe pour toi.";
  elements.saveButton.innerHTML = isEditing
    ? "Enregistrer les modifications"
    : '<span class="plus-icon">+</span> Placer sur le globe';
  if (listingToEdit) {
    elements.form.elements.title.value = listingToEdit.title || "";
    elements.form.elements.address.value = listingToEdit.address || "";
    elements.form.elements.rent.value = Number(listingToEdit.rent) > 0 ? listingToEdit.rent : "";
    elements.form.elements.type.value = listingToEdit.type || "Appartement";
    elements.form.elements.status.value = listingToEdit.status || "saved";
    elements.form.elements.url.value = safeHttpUrl(listingToEdit.url);
    elements.form.elements.notes.value = listingToEdit.notes || "";
  }
  elements.form.elements.imageUrl.value = "";
  renderPhotoEditor();
  elements.modal.classList.add("open");
  elements.modal.setAttribute("aria-hidden", "false");
  window.setTimeout(() => elements.form.elements.title.focus(), 50);
}

function closeModal(force = false) {
  if (geocodeInProgress && !force) return;
  photoImportToken += 1;
  photoImportInProgress = false;
  elements.saveButton.disabled = false;
  elements.modal.classList.remove("open");
  elements.modal.setAttribute("aria-hidden", "true");
  elements.form.reset();
  window.clearTimeout(addressLookupTimer);
  addressLookupToken += 1;
  addressSearchResults = [];
  selectedGeocode = null;
  selectedGeocodeAddress = "";
  elements.addressSuggestions.innerHTML = "";
  hideAddressSuggestions();
  elements.photoStatus.textContent = "";
  elements.photoEditorGallery.innerHTML = "";
  elements.clearGalleryButton.hidden = true;
  elements.form.elements.address.readOnly = false;
  document.querySelector("#modal-kicker").textContent = "UNE NOUVELLE PISTE ?";
  document.querySelector("#modal-title").textContent = "Ajouter un logement";
  document.querySelector("#modal-description").textContent = "Ajoute l’adresse de l’annonce : on la placera sur le globe pour toi.";
  elements.saveButton.innerHTML = '<span class="plus-icon">+</span> Placer sur le globe';
  editingListingId = null;
  editorPhotos = [];
}

function openTechnicalModal() {
  technicalModalTrigger = document.activeElement;
  elements.technicalModal.classList.add("open");
  elements.technicalModal.setAttribute("aria-hidden", "false");
  window.setTimeout(() => elements.technicalModal.querySelector("[data-close-technical]").focus(), 50);
}

function closeTechnicalModal() {
  elements.technicalModal.classList.remove("open");
  elements.technicalModal.setAttribute("aria-hidden", "true");
  if (technicalModalTrigger instanceof HTMLElement) technicalModalTrigger.focus();
}

function requestConfirmation(message, title = "On retire cette piste ?") {
  if (confirmResolver) return Promise.resolve(false);
  confirmTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  elements.confirmTitle.textContent = title;
  elements.confirmMessage.textContent = message;
  elements.confirmModal.classList.add("open");
  elements.confirmModal.setAttribute("aria-hidden", "false");
  window.setTimeout(() => elements.confirmCancel.focus(), 0);
  return new Promise((resolve) => {
    confirmResolver = resolve;
  });
}

function settleConfirmation(confirmed) {
  if (!confirmResolver) return;
  const resolve = confirmResolver;
  confirmResolver = null;
  elements.confirmModal.classList.remove("open");
  elements.confirmModal.setAttribute("aria-hidden", "true");
  resolve(confirmed);
  if (confirmTrigger?.isConnected) confirmTrigger.focus();
  confirmTrigger = null;
}

function romanNumber(value) {
  const numerals = { I: 1, V: 5, X: 10 };
  let total = 0;
  for (let index = 0; index < value.length; index += 1) {
    const current = numerals[value[index].toUpperCase()] || 0;
    const next = numerals[value[index + 1]?.toUpperCase()] || 0;
    total += current < next ? -current : current;
  }
  return total;
}

function normalizeAddressQuery(address) {
  const query = address.trim();
  const arrondissement = query.match(/\bparis(?:[\s,]+)(\d{1,2}|[ivx]{1,4})(?:e|eme|ème)?\b/i);
  if (!arrondissement) return query;
  const number = /^\d+$/.test(arrondissement[1]) ? Number(arrondissement[1]) : romanNumber(arrondissement[1]);
  return number >= 1 && number <= 20 ? `${number}e arrondissement, Paris, France` : query;
}

function locationFromResult(result) {
  const details = result.address || {};
  const lat = Number(result.lat);
  const lng = Number(result.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || !result.display_name) return null;
  return {
    lat,
    lng,
    city: details.city || details.town || details.village || details.municipality || details.county || details.state_district || "",
    country: details.country || "",
    countryCode: details.country_code || "",
    displayName: result.display_name,
  };
}

async function findAddresses(address, requestToken) {
  const wait = Math.max(0, 1000 - (Date.now() - lastGeocodeAt));
  if (wait) await new Promise((resolve) => window.setTimeout(resolve, wait));
  if (requestToken !== addressLookupToken) return null;
  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("addressdetails", "1");
  url.searchParams.set("limit", "5");
  url.searchParams.set("accept-language", "fr");
  url.searchParams.set("q", normalizeAddressQuery(address));
  lastGeocodeAt = Date.now();
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error("Le service de recherche de lieux ne répond pas pour le moment.");
  const results = await response.json();
  return results.map(locationFromResult).filter(Boolean);
}

function hideAddressSuggestions() {
  elements.addressSuggestions.hidden = true;
  elements.form.elements.address.setAttribute("aria-expanded", "false");
}

function renderAddressSuggestions(results) {
  addressSearchResults = results;
  elements.addressSuggestions.innerHTML = results.map((result, index) => `
    <button type="button" class="address-suggestion" role="option" aria-selected="false" data-address-suggestion="${index}">
      <strong>${safeText(result.displayName)}</strong>
      <span>${safeText([result.city, result.country].filter(Boolean).join(" · "))}</span>
    </button>
  `).join("");
  elements.addressSuggestions.hidden = results.length === 0;
  elements.form.elements.address.setAttribute("aria-expanded", String(results.length > 0));
}

async function loadAddressSuggestions(query, requestToken) {
  if (requestToken !== addressLookupToken) return;
  elements.addressStatus.textContent = "Recherche des lieux…";
  try {
    const results = await findAddresses(query, requestToken);
    if (requestToken !== addressLookupToken || !results) return;
    renderAddressSuggestions(results);
    elements.addressStatus.textContent = results.length
      ? "Choisis le bon résultat pour confirmer le repère sur la carte."
      : "Aucun lieu trouvé. Essaie avec le code postal, la ville et le pays.";
  } catch (error) {
    if (requestToken !== addressLookupToken) return;
    renderAddressSuggestions([]);
    elements.addressStatus.textContent = error instanceof Error ? error.message : "La recherche de lieux a échoué.";
  }
}

function handleAddressInput() {
  const address = elements.form.elements.address.value.trim();
  selectedGeocode = null;
  selectedGeocodeAddress = "";
  addressSearchResults = [];
  window.clearTimeout(addressLookupTimer);
  const requestToken = ++addressLookupToken;
  hideAddressSuggestions();
  if (address.length < 3) {
    elements.addressStatus.textContent = "Saisis au moins 3 caractères pour chercher un lieu.";
    return;
  }
  elements.addressStatus.textContent = "Recherche des lieux…";
  addressLookupTimer = window.setTimeout(() => loadAddressSuggestions(address, requestToken), 450);
}

function chooseAddressSuggestion(index) {
  const location = addressSearchResults[index];
  if (!location) return;
  selectedGeocode = location;
  selectedGeocodeAddress = location.displayName;
  elements.form.elements.address.value = location.displayName;
  elements.addressStatus.textContent = `Repère confirmé : ${[location.city, location.country].filter(Boolean).join(", ") || location.displayName}`;
  addressSearchResults = [];
  hideAddressSuggestions();
  showFormError("");
}

async function handleSubmit(event) {
  event.preventDefault();
  if (geocodeInProgress || photoImportInProgress) return;
  if (!addPhotoLink()) return;
  const formData = new FormData(elements.form);
  const title = String(formData.get("title") || "").trim();
  const address = String(formData.get("address") || "").trim();
  const rawUrl = String(formData.get("url") || "").trim();
  const editingListing = editingListingId ? listings.find((item) => item.id === editingListingId) : null;
  if (editingListingId && !editingListing) {
    showFormError("Ce logement n’est plus disponible dans ton carnet.");
    return;
  }
  if (!title || !address) {
    showFormError("Renseigne au minimum le nom de l’annonce et son adresse.");
    return;
  }
  if (!selectedGeocode || selectedGeocodeAddress !== address) {
    showFormError("Choisis un lieu dans les suggestions pour confirmer le bon repère sur la carte.");
    if (!addressSearchResults.length) {
      window.clearTimeout(addressLookupTimer);
      const requestToken = ++addressLookupToken;
      await loadAddressSuggestions(address, requestToken);
    }
    return;
  }
  let link = "";
  try {
    link = parseOptionalHttpUrl(rawUrl, "Le lien doit commencer par https:// ou http://.");
  } catch (error) {
    showFormError(error instanceof Error ? error.message : "Vérifie les liens saisis.");
    return;
  }

  const photos = [...new Set(editorPhotos)];
  const firstPhoto = photos[0] || "";
  const fields = {
    title,
    address,
    rent: Number(formData.get("rent")) || 0,
    type: String(formData.get("type") || "Appartement"),
    status: String(formData.get("status") || "saved"),
    url: link,
    imageUrl: imageUrlFromInput(firstPhoto),
    imageData: safeLocalImageData(firstPhoto),
    photos,
    notes: String(formData.get("notes") || "").trim(),
  };

  if (editingListing && address === editingListing.address) {
    const original = { ...editingListing };
    delete editingListing.coverPhotoIndex;
    Object.assign(editingListing, fields);
    if (!saveListings()) {
      Object.assign(editingListing, original);
      return;
    }
    selectedId = editingListing.id;
    closeModal();
    renderAll();
    renderCalendar();
    return;
  }

  geocodeInProgress = true;
  elements.saveButton.disabled = true;
  elements.saveButton.innerHTML = `<span class="loading-spinner"></span> ${editingListing ? "Recherche de la nouvelle adresse…" : "Recherche de l’adresse…"}`;
  showFormError("");
  try {
    const location = {
      lat: selectedGeocode.lat,
      lng: selectedGeocode.lng,
      city: selectedGeocode.city,
      country: selectedGeocode.country,
      countryCode: selectedGeocode.countryCode,
    };
    let listing;
    if (editingListing) {
      const original = { ...editingListing };
      Object.assign(editingListing, fields, location);
      listing = editingListing;
      if (!saveListings()) {
        Object.assign(editingListing, original);
        return;
      }
    } else {
      listing = {
        id: crypto.randomUUID(),
        ...fields,
        ...location,
        currency: "EUR",
        favorite: false,
        createdAt: Date.now(),
      };
      listings.unshift(listing);
      activeRegion = "all";
      document.querySelectorAll(".region-pill").forEach((button) => button.classList.toggle("active", button.dataset.region === "all"));
      if (!saveListings()) {
        listings.shift();
        return;
      }
    }
    selectedId = listing.id;
    closeModal(true);
    renderAll();
    renderCalendar();
    focusMapOnListing(listing);
  } catch (error) {
    showFormError(error instanceof Error ? error.message : "Impossible de localiser cette adresse. Réessaie dans un instant.");
  } finally {
    geocodeInProgress = false;
    elements.saveButton.disabled = false;
    elements.saveButton.innerHTML = editingListing
      ? "Enregistrer les modifications"
      : '<span class="plus-icon">+</span> Placer sur le globe';
  }
}

function toggleFavorite(id) {
  const listing = listings.find((item) => item.id === id);
  if (!listing) return;
  listing.favorite = !listing.favorite;
  saveListings();
  renderAll();
}

function handleListClick(event) {
  const favoriteButton = event.target.closest("[data-favorite-id]");
  if (favoriteButton) {
    event.stopPropagation();
    toggleFavorite(favoriteButton.dataset.favoriteId);
    return;
  }
  const card = event.target.closest("[data-listing-id]");
  if (card) setSelected(card.dataset.listingId);
}

function handleDetailChange(event) {
  const templateSelect = event.target.closest("#listing-message-template");
  if (templateSelect) {
    const listing = listings.find((item) => item.id === selectedId);
    const template = profile.templates.find((item) => item.id === templateSelect.value);
    const preview = elements.detail.querySelector("[data-message-preview]");
    const status = elements.detail.querySelector("#listing-message-status");
    if (listing && template && preview) {
      preview.value = fillMessageTemplate(template.body, listing);
      if (status) status.textContent = "Modèle prêt à relire. Aucun message n’est envoyé automatiquement.";
    }
    return;
  }
  const select = event.target.closest("[data-status-id]");
  if (!select) return;
  const listing = listings.find((item) => item.id === select.dataset.statusId);
  if (!listing || !STATUS[select.value]) return;
  listing.status = select.value;
  saveListings();
  renderAll();
}

async function handleDetailClick(event) {
  const copyMessageButton = event.target.closest("[data-copy-listing-message]");
  if (copyMessageButton) {
    const listing = listings.find((item) => item.id === copyMessageButton.dataset.copyListingMessage);
    const status = elements.detail.querySelector("#listing-message-status");
    const preview = elements.detail.querySelector("[data-message-preview]");
    if (!listing || !status || !preview) return;
    const message = preview.value.trim();
    if (!message) {
      status.textContent = "Ajoute un petit mot avant de le copier.";
      return;
    }
    try {
      await navigator.clipboard.writeText(message);
      status.textContent = "Ton message relu est copié. Colle-le dans la conversation de l’annonce quand tu es prêt.";
    } catch {
      status.textContent = `La copie n’est pas disponible ici. Voici ton message à copier :\n${message}`;
    }
    return;
  }
  const galleryButton = event.target.closest("[data-gallery-photo-index]");
  if (galleryButton) {
    const listing = listings.find((item) => item.id === selectedId);
    const index = Number(galleryButton.dataset.galleryPhotoIndex);
    if (listing && Number.isInteger(index)) openPhotoLightbox(getListingPhotos(listing), index, listing.title);
    return;
  }
  const editButton = event.target.closest("[data-edit-id]");
  if (editButton) {
    const listing = listings.find((item) => item.id === editButton.dataset.editId);
    if (listing) openModal(listing);
    return;
  }
  const favorite = event.target.closest("[data-favorite-id]");
  if (favorite) {
    toggleFavorite(favorite.dataset.favoriteId);
    return;
  }
  const deleteButton = event.target.closest("[data-delete-id]");
  if (deleteButton) {
    const listing = listings.find((item) => item.id === deleteButton.dataset.deleteId);
    if (!listing) return;
    const confirmed = await requestConfirmation(`« ${listing.title} » sera retirée de ton carnet. Cette action ne pourra pas être annulée.`);
    if (!confirmed) return;
    listings = listings.filter((item) => item.id !== listing.id);
    selectedId = null;
    saveListings();
    renderAll();
    renderCalendar();
  }
}

function exportData() {
  const blob = new Blob([JSON.stringify(listings, null, 2)], { type: "application/json" });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = "nidailleurs-logements.json";
  link.click();
  URL.revokeObjectURL(downloadUrl);
}

function escapeICS(value) {
  return String(value || "")
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function foldICSLine(line) {
  const encoder = new TextEncoder();
  const folded = [];
  let current = "";
  let bytes = 0;
  for (const character of line) {
    const characterBytes = encoder.encode(character).length;
    if (bytes + characterBytes > 75 && current) {
      folded.push(current);
      current = ` ${character}`;
      bytes = characterBytes + 1;
    } else {
      current += character;
      bytes += characterBytes;
    }
  }
  folded.push(current);
  return folded.join("\r\n");
}

function eventDescription(event, listing = null) {
  const lines = [`Type : ${EVENT_KINDS[event.kind] || "Étape"}`];
  if (event.notes?.trim()) lines.push(`Détails : ${event.notes.trim()}`);
  if (listing) {
    lines.push(`Logement : ${listing.title}`);
    lines.push(`Type de logement : ${listing.type || "Logement"}`);
    lines.push(`Ville : ${[listing.city, listing.country].filter(Boolean).join(", ") || listing.address}`);
    if (Number(listing.rent) > 0) lines.push(`Loyer : ${formatPrice(listing.rent, listing.currency)}`);
    lines.push(`Statut : ${STATUS[listing.status] || STATUS.saved}`);
    if (listing.url) lines.push(`Annonce : ${safeHttpUrl(listing.url)}`);
    const photo = safeHttpUrl(getListingPhotos(listing)[0]);
    if (photo) lines.push(`Photo de la galerie : ${photo}`);
  }
  return lines.join("\n");
}

function googleCalendarUrl({ title, date, description = "", location = "" }) {
  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action", "TEMPLATE");
  url.searchParams.set("text", title);
  url.searchParams.set("dates", `${date.replace(/-/g, "")}/${addDays(date, 1).replace(/-/g, "")}`);
  if (description) url.searchParams.set("details", description);
  if (location) url.searchParams.set("location", location);
  url.searchParams.set("sf", "true");
  url.searchParams.set("output", "xml");
  return url.href;
}

function calendarICSContent() {
  const events = [
    ...calendar.events.map((event) => ({
      id: `event-${event.id}`,
      title: event.title,
      date: event.date,
      kind: EVENT_KINDS[event.kind] || "Étape",
      event,
    })),
    {
      id: "moving-day",
      title: "Jour J · date cible",
      date: calendar.targetDate,
      kind: "Date cible",
      event: { kind: "milestone", notes: "Date cible de déménagement choisie dans Nid’Ailleurs." },
    },
  ].sort((first, second) => first.date.localeCompare(second.date));
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//NidAilleurs//Calendrier personnel//FR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Nid’Ailleurs · Mon prochain chez-moi",
    ...events.flatMap((entry) => {
      const event = entry.event;
      const listing = listings.find((item) => item.id === event.listingId);
      const lines = [
        "BEGIN:VEVENT",
        `UID:${encodeURIComponent(entry.id)}@nidailleurs.digitalblueskye.com`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${entry.date.replace(/-/g, "")}`,
        `DTEND;VALUE=DATE:${addDays(entry.date, 1).replace(/-/g, "")}`,
        `SUMMARY:${escapeICS(entry.title)}`,
        `DESCRIPTION:${escapeICS(eventDescription(event, listing))}`,
      ];
      if (listing?.address) lines.push(`LOCATION:${escapeICS(listing.address)}`);
      if (safeHttpUrl(listing?.url)) lines.push(`URL:${safeHttpUrl(listing.url)}`);
      lines.push("END:VEVENT");
      return lines;
    }),
    ...calendar.tasks.map((task) => [
      "BEGIN:VTODO",
      `UID:${encodeURIComponent(`task-${task.id}`)}@nidailleurs.digitalblueskye.com`,
      `DTSTAMP:${stamp}`,
      `SUMMARY:${escapeICS(task.title)}`,
      `STATUS:${task.done ? "COMPLETED" : "NEEDS-ACTION"}`,
      `DESCRIPTION:${escapeICS("Préparation du déménagement · Nid’Ailleurs")}`,
      "END:VTODO",
    ]),
    "END:VCALENDAR",
    "",
  ];
  return lines.map(foldICSLine).join("\r\n");
}

function exportCalendarICS() {
  const blob = new Blob([calendarICSContent()], { type: "text/calendar;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = "nidailleurs-calendrier.ics";
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  elements.calendarShareStatus.textContent = "Ton calendrier .ics est prêt pour Calendrier sur Mac ou Google Agenda.";
}

function calendarShareText() {
  const days = Number(elements.countdownLiveDays.textContent);
  const hours = Number(elements.countdownLiveHours.textContent);
  const nextEvent = [...calendar.events]
    .filter((event) => !event.done && event.date >= todayISO())
    .sort((first, second) => first.date.localeCompare(second.date))[0];
  const listing = listings.find((item) => item.id === shareListingId);
  const lines = [
    "Je prépare mon prochain nid avec Nid’Ailleurs.",
    `Date rêvée : ${formatCalendarDate(calendar.targetDate)}.`,
    `Encore ${days} jours et ${hours} heures avant le jour J.`,
    `Préparation : ${calendar.tasks.filter((task) => task.done).length}/${calendar.tasks.length} étapes cochées.`,
  ];
  if (nextEvent) lines.push(`Prochaine étape : ${nextEvent.title}, le ${formatCalendarDate(nextEvent.date)}.`);
  if (listing) {
    const location = [listing.city, listing.country].filter(Boolean).join(", ");
    lines.push(`Annonce suivie : ${listing.title}${location ? ` · ${location}` : ""}${Number(listing.rent) > 0 ? ` · ${formatPrice(listing.rent, listing.currency)}` : ""}.`);
  }
  return lines.join("\n");
}

function openShareUrl(url) {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
}

async function copyCalendarShareText(channel, statusElement = elements.calendarShareStatus) {
  const message = `${calendarShareText()}\n${PUBLIC_SHARE_URL}`;
  try {
    await navigator.clipboard.writeText(message);
    statusElement.textContent = channel === "instagram"
      ? "La légende est copiée. Ajoute l’image téléchargée à ta story ou à ton message Instagram."
      : "Ton petit message est copié dans le presse-papiers.";
  } catch {
    statusElement.textContent = `Copie indisponible ici. Tu peux reprendre ce texte : ${message}`;
  }
}

function drawShareCardPanel(context, x, y, width, height, fill = "#2b213d") {
  context.beginPath();
  context.roundRect(x, y, width, height, 28);
  context.fillStyle = fill;
  context.fill();
  context.strokeStyle = "#ffffff24";
  context.lineWidth = 2;
  context.stroke();
}

function drawShareCardText(context, value, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = String(value || "").split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (context.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = candidate;
  }
  if (line) lines.push(line);
  const visibleLines = lines.slice(0, maxLines);
  if (lines.length > maxLines) {
    let last = visibleLines[maxLines - 1];
    while (last && context.measureText(`${last}…`).width > maxWidth) last = last.slice(0, -1);
    visibleLines[maxLines - 1] = `${last}…`;
  }
  visibleLines.forEach((text, index) => context.fillText(text, x, y + index * lineHeight));
  return y + visibleLines.length * lineHeight;
}

function loadShareCardImage(source) {
  if (!source) return Promise.resolve(null);
  return new Promise((resolve) => {
    const image = new Image();
    const timeout = window.setTimeout(() => resolve(null), 5000);
    image.onload = () => {
      window.clearTimeout(timeout);
      resolve(image);
    };
    image.onerror = () => {
      window.clearTimeout(timeout);
      resolve(null);
    };
    if (/^https?:/i.test(source)) image.crossOrigin = "anonymous";
    image.src = source;
  });
}

async function createCalendarShareCard() {
  const shareEvents = [...calendar.events].sort((first, second) => first.date.localeCompare(second.date));
  const shareTasks = calendar.tasks;
  const eventPanelY = 500;
  const eventPanelHeight = Math.max(250, 130 + shareEvents.length * 92);
  const preparationPanelY = eventPanelY + eventPanelHeight + 30;
  const preparationPanelHeight = Math.max(230, 175 + shareTasks.length * 52);
  const listingPanelY = preparationPanelY + preparationPanelHeight + 30;
  const listingPanelHeight = 480;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = Math.max(1920, listingPanelY + listingPanelHeight + 90);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Impossible de préparer la carte à partager.");

  const listing = listings.find((item) => item.id === shareListingId) || null;
  const photoSources = listing ? getListingPhotos(listing) : [];
  const photoSource = photoSources[0] || "";
  const photo = await loadShareCardImage(photoSource);
  const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#171020");
  gradient.addColorStop(0.55, "#2a1e3c");
  gradient.addColorStop(1, "#3b284a");
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.globalAlpha = 0.18;
  context.fillStyle = "#a887da";
  context.beginPath(); context.arc(1000, 155, 210, 0, Math.PI * 2); context.fill();
  context.fillStyle = "#e997ae";
  context.beginPath(); context.arc(40, canvas.height - 180, 230, 0, Math.PI * 2); context.fill();
  context.globalAlpha = 1;

  context.fillStyle = "#f4edff";
  context.font = "700 50px Arial, sans-serif";
  context.fillText("Nid’Ailleurs", 72, 112);
  context.fillStyle = "#c9b9df";
  context.font = "500 24px Arial, sans-serif";
  context.fillText("MON PROCHAIN CHEZ-MOI", 74, 153);

  drawShareCardPanel(context, 56, 195, 968, 270, "#382949");
  context.fillStyle = "#d1b9f4";
  context.font = "700 20px Arial, sans-serif";
  context.fillText("MON HORIZON", 92, 250);
  context.fillStyle = "#fff8ff";
  context.font = "700 42px Arial, sans-serif";
  context.fillText(formatCalendarDate(calendar.targetDate), 92, 310);
  context.fillStyle = "#ddcdee";
  context.font = "600 27px Arial, sans-serif";
  context.fillText(`${elements.countdownLiveDays.textContent} jours · ${elements.countdownLiveHours.textContent} h avant le jour J`, 92, 367);
  context.fillStyle = "#bda8d5";
  context.font = "500 20px Arial, sans-serif";
  context.fillText("Un petit pas à la fois, le grand jour approche.", 92, 415);

  const today = todayISO();
  const allUpcomingEvents = [...calendar.events]
    .filter((event) => !event.done && event.date >= today)
    .sort((first, second) => first.date.localeCompare(second.date));
  const upcoming = allUpcomingEvents;
  drawShareCardPanel(context, 56, eventPanelY, 968, eventPanelHeight);
  context.fillStyle = "#f3eaff";
  context.font = "700 27px Arial, sans-serif";
  context.fillText("MES PROCHAINES ÉTAPES", 92, 552);
  if (upcoming.length) {
    upcoming.forEach((event, index) => {
      const rowY = 615 + index * 92;
      context.fillStyle = index === 0 ? "#ed91aa" : "#a88ad6";
      context.beginPath(); context.arc(103, rowY - 5, 8, 0, Math.PI * 2); context.fill();
      context.fillStyle = "#c6b7d6";
      context.font = "600 18px Arial, sans-serif";
      context.fillText(`${formatCalendarDate(event.date)} · ${EVENT_KINDS[event.kind] || "Étape"}`, 128, rowY);
      context.fillStyle = "#fff8ff";
      context.font = "600 23px Arial, sans-serif";
      const eventDetails = [event.title, event.notes, listings.find((item) => item.id === event.listingId)?.title].filter(Boolean).join(" · ");
      drawShareCardText(context, eventDetails, 128, rowY + 31, 820, 27, 2);
    });
  } else {
    context.fillStyle = "#d3c4df";
    context.font = "500 21px Arial, sans-serif";
    drawShareCardText(context, "Ajoute une visite, une relance ou un jalon pour composer ton fil de route.", 92, 625, 850, 32, 3);
  }

  const doneTasks = calendar.tasks.filter((task) => task.done).length;
  drawShareCardPanel(context, 56, preparationPanelY, 968, preparationPanelHeight, "#30243f");
  context.fillStyle = "#f3eaff";
  context.font = "700 27px Arial, sans-serif";
  context.fillText("MA PRÉPARATION", 92, preparationPanelY + 52);
  context.fillStyle = "#d4c2eb";
  context.font = "600 22px Arial, sans-serif";
  context.fillText(`${doneTasks} / ${calendar.tasks.length} petites étapes accomplies`, 92, preparationPanelY + 97);
  const progressWidth = 880;
  context.fillStyle = "#4a3a5b";
  context.beginPath(); context.roundRect(92, preparationPanelY + 120, progressWidth, 14, 7); context.fill();
  context.fillStyle = "#b292df";
  context.beginPath(); context.roundRect(92, preparationPanelY + 120, progressWidth * (calendar.tasks.length ? doneTasks / calendar.tasks.length : 0), 14, 7); context.fill();
  if (shareTasks.length) {
    shareTasks.forEach((task, index) => {
      const rowY = preparationPanelY + 170 + index * 52;
      context.fillStyle = task.done ? "#8dc9b0" : "#ed91aa";
      context.beginPath(); context.arc(101, rowY - 6, 5, 0, Math.PI * 2); context.fill();
      context.fillStyle = task.done ? "#c2b9cb" : "#f1e9fa";
      context.font = "500 19px Arial, sans-serif";
      drawShareCardText(context, task.title, 122, rowY, 820, 24, 2);
    });
  } else {
    context.fillStyle = "#d3c4df";
    context.font = "600 22px Arial, sans-serif";
    context.fillText("Tout est prêt pour le grand départ !", 92, preparationPanelY + 172);
  }

  drawShareCardPanel(context, 56, listingPanelY, 968, listingPanelHeight, "#382949");
  context.fillStyle = "#f3eaff";
  context.font = "700 27px Arial, sans-serif";
  context.fillText("UN PETIT NID DANS LE VISEUR", 92, listingPanelY + 50);
  if (listing) {
    const imageX = 92, imageY = listingPanelY + 90, imageW = 390, imageH = 300;
    context.save();
    context.beginPath(); context.roundRect(imageX, imageY, imageW, imageH, 22); context.clip();
    if (photo) {
      const scale = Math.max(imageW / photo.width, imageH / photo.height);
      const cropWidth = imageW / scale, cropHeight = imageH / scale;
      context.drawImage(photo, (photo.width - cropWidth) / 2, (photo.height - cropHeight) / 2, cropWidth, cropHeight, imageX, imageY, imageW, imageH);
    } else {
      const photoGradient = context.createLinearGradient(imageX, imageY, imageX + imageW, imageY + imageH);
      photoGradient.addColorStop(0, "#59436f"); photoGradient.addColorStop(1, "#a26c86");
      context.fillStyle = photoGradient; context.fillRect(imageX, imageY, imageW, imageH);
      context.fillStyle = "#fff1fb"; context.font = "700 80px Arial, sans-serif"; context.fillText("⌂", imageX + 155, imageY + 190);
      context.fillStyle = "#f7eafd"; context.font = "600 19px Arial, sans-serif"; context.fillText("Aperçu à ajouter", imageX + 128, imageY + 244);
    }
    context.restore();

    const detailsX = 530;
    context.fillStyle = "#fff8ff";
    context.font = "700 29px Arial, sans-serif";
    let detailY = drawShareCardText(context, listing.title, detailsX, listingPanelY + 125, 435, 36, 2);
    context.fillStyle = "#cbb9dd";
    context.font = "500 21px Arial, sans-serif";
    detailY = drawShareCardText(context, [listing.type || "Logement", listing.city, listing.country].filter(Boolean).join(" · "), detailsX, detailY + 24, 435, 29, 3);
    if (elements.shareIncludeAddress.checked) {
      detailY = drawShareCardText(context, listing.address, detailsX, detailY + 20, 435, 28, 3);
    }
    context.fillStyle = "#f1d8e6";
    context.font = "700 26px Arial, sans-serif";
    detailY = drawShareCardText(context, formatPrice(listing.rent, listing.currency), detailsX, detailY + 34, 435, 32, 1);
    context.fillStyle = "#cab7df";
    context.font = "500 19px Arial, sans-serif";
    detailY = drawShareCardText(context, STATUS[listing.status] || STATUS.saved, detailsX, detailY + 24, 435, 25, 1);
    const listingUrl = safeHttpUrl(listing.url);
    if (listingUrl) {
      context.fillStyle = "#d1b9f4";
      context.font = "500 17px Arial, sans-serif";
      drawShareCardText(context, new URL(listingUrl).hostname, detailsX, detailY + 18, 435, 22, 1);
    }
  } else {
    context.fillStyle = "#d3c4df";
    context.font = "500 22px Arial, sans-serif";
    drawShareCardText(context, "Choisis une annonce dans les options de partage pour afficher sa photo et ses détails ici.", 92, listingPanelY + 130, 850, 32, 3);
  }

  context.fillStyle = "#c0accf";
  context.font = "600 18px Arial, sans-serif";
  context.fillText("De partout et d’ailleurs, en route vers ton prochain nid.", 72, canvas.height - 65);
  context.textAlign = "right";
  context.font = "500 16px Arial, sans-serif";
  context.fillText("nidailleurs.digitalblueskye.com", 1008, canvas.height - 65);
  context.textAlign = "left";
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob((result) => result ? resolve(result) : reject(new Error("La carte PNG n’a pas pu être créée.")), "image/png");
  });
  return { blob, photoRequested: Boolean(photoSource), photoIncluded: Boolean(photo) };
}

async function openShareCardPreview() {
  elements.calendarShareMenu.open = false;
  elements.shareCardStatus.textContent = "Je prépare ta carte…";
  elements.shareCardModal.classList.add("open");
  elements.shareCardModal.setAttribute("aria-hidden", "false");
  try {
    const result = await createCalendarShareCard();
    if (shareCardPreviewUrl) URL.revokeObjectURL(shareCardPreviewUrl);
    shareCardBlob = result.blob;
    shareCardPreviewUrl = URL.createObjectURL(result.blob);
    elements.shareCardPreview.src = shareCardPreviewUrl;
    elements.shareCardStatus.textContent = result.photoRequested && !result.photoIncluded
      ? "Carte prête. La source de la photo ne permet pas de l’intégrer; l’annonce et ses détails restent présents."
      : "Carte prête. Vérifie-la avant de la télécharger ou de la partager.";
    elements.shareCardClose.focus();
  } catch (error) {
    elements.shareCardStatus.textContent = error instanceof Error ? error.message : "La carte n’a pas pu être préparée.";
  }
}

function closeShareCardPreview() {
  elements.shareCardModal.classList.remove("open");
  elements.shareCardModal.setAttribute("aria-hidden", "true");
  if (shareCardPreviewUrl) URL.revokeObjectURL(shareCardPreviewUrl);
  shareCardPreviewUrl = "";
  shareCardBlob = null;
}

function downloadShareCard() {
  if (!shareCardBlob) {
    elements.shareCardStatus.textContent = "Prévisualise d’abord la carte pour la préparer.";
    return;
  }
  const url = URL.createObjectURL(shareCardBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "nidailleurs-carte-a-partager.png";
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  elements.shareCardStatus.textContent = "Image téléchargée. Tu peux la joindre à une publication ou l’envoyer à un proche.";
}

async function shareShareCard() {
  if (!shareCardBlob) {
    elements.shareCardStatus.textContent = "Prévisualise d’abord la carte pour la préparer.";
    return;
  }
  const file = new File([shareCardBlob], "nidailleurs-carte-a-partager.png", { type: "image/png" });
  const shareData = { files: [file], title: "Mon prochain chez-moi", text: calendarShareText(), url: PUBLIC_SHARE_URL };
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share(shareData);
      elements.shareCardStatus.textContent = "Carte partagée via la feuille de partage de ton appareil.";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      elements.shareCardStatus.textContent = "Le partage direct n’est pas disponible. Télécharge l’image pour l’ajouter manuellement.";
    }
  } else {
    downloadShareCard();
    elements.shareCardStatus.textContent = "Le partage d’image direct n’est pas disponible ici. La carte est téléchargée pour WhatsApp, Instagram, Facebook ou AirDrop.";
  }
}

async function handleShareCardChannel(channel) {
  if (!shareCardBlob) {
    elements.shareCardStatus.textContent = "Prévisualise d’abord la carte pour la préparer.";
    return;
  }
  const file = new File([shareCardBlob], "nidailleurs-carte-a-partager.png", { type: "image/png" });
  if (channel === "instagram" && navigator.share && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: "Mon prochain chez-moi",
        text: `${calendarShareText()}\n${PUBLIC_SHARE_URL}`,
      });
      const channelName = channel === "whatsapp" ? "WhatsApp" : channel === "facebook" ? "Facebook" : "Instagram";
      elements.shareCardStatus.textContent = `La fiche image et son message sont prêts. Choisis ${channelName} dans la feuille de partage pour les envoyer ensemble.`;
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }
  if (channel === "whatsapp") {
    downloadShareCard();
    openShareUrl(`https://wa.me/?text=${encodeURIComponent(`${calendarShareText()}\n${PUBLIC_SHARE_URL}`)}`);
    elements.shareCardStatus.textContent = "WhatsApp s’ouvre directement avec ton message. Ajoute la fiche téléchargée à la conversation pour afficher son image.";
    return;
  }
  if (channel === "facebook") {
    downloadShareCard();
    openShareUrl(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(PUBLIC_SHARE_URL)}&quote=${encodeURIComponent(calendarShareText())}`);
    elements.shareCardStatus.textContent = "Facebook s’ouvre directement avec ton texte. Ajoute la fiche téléchargée à ta publication pour afficher son image.";
    return;
  }
  if (channel === "instagram") {
    downloadShareCard();
    await copyCalendarShareText("instagram", elements.shareCardStatus);
  }
}

async function handleCalendarShare(channel) {
  if (channel === "preview") await openShareCardPreview();
}

async function initGlobe() {
  const GlobeFactory = window.Globe;
  if (!GlobeFactory) {
    elements.globeLoading.textContent = "Le globe n’a pas pu être chargé. Vérifie ta connexion internet.";
    return;
  }
  globe = GlobeFactory()(document.querySelector("#globeViz"))
    .backgroundColor("rgba(0,0,0,0)")
    .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg")
    .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
    .showAtmosphere(true)
    .atmosphereColor("#9aa9ff")
    .atmosphereAltitude(0.16)
    .showGraticules(false)
    .pointsData([])
    .pointLat("lat")
    .pointLng("lng")
    .pointAltitude(0.035)
    .pointRadius(0.43)
    .pointColor((point) => point.favorite ? "#f18198" : "#5975ed")
    .pointResolution(10)
    .pointsMerge(false)
    .onPointClick((point) => openListingFromMap(point.id))
    .onPointHover(renderMapTooltip)
    .width(document.querySelector(".globe-wrap").clientWidth)
    .height(document.querySelector(".globe-wrap").clientHeight);

  const controls = globe.controls();
  controls.autoRotate = true;
  globeRotationPaused = false;
  updateGlobeRotationButton();
  controls.autoRotateSpeed = 0.32;
  controls.enableDamping = true;
  controls.enableZoom = true;
  controls.enablePan = false;
  controls.zoomSpeed = 0.55;
  controls.minDistance = 110;
  controls.maxDistance = 440;
  globe.pointOfView({ lat: 22, lng: 6, altitude: 2.05 }, 0);

  try {
    const response = await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json");
    if (!response.ok) throw new Error("Données de la carte indisponibles");
    const topology = await response.json();
    countries = topojson.feature(topology, topology.objects.countries).features;
    renderFlatMapCountries();
    globe.polygonsData(countries)
      .polygonCapColor(() => "rgba(102, 125, 220, 0.015)")
      .polygonSideColor(() => "rgba(110, 125, 210, 0.025)")
      .polygonStrokeColor(() => "rgba(238, 230, 255, 0.62)")
      .polygonAltitude(0.0025)
      .polygonLabel((country) => `<span style="font:600 11px 'DM Sans',sans-serif;color:#465174">${safeText(country.properties.name || "Région")}</span>`)
      .onPolygonHover((country) => {
        globe.polygonCapColor((polygon) => polygon === country ? "rgba(99, 120, 226, 0.16)" : "rgba(102, 125, 220, 0.015)");
      });
  } catch {
    elements.globeLoading.textContent = "Le fond de carte n’a pas pu être chargé. Les marqueurs restent disponibles.";
  } finally {
    window.setTimeout(() => elements.globeLoading.classList.add("hidden"), 400);
  }
  updateMarkers();
}

document.addEventListener("click", (event) => {
  const fontMenu = document.querySelector("#font-menu");
  if (fontMenu && !fontMenu.contains(event.target)) fontMenu.open = false;
  const statCard = event.target.closest("[data-stat-action]");
  if (statCard) handleStatAction(statCard.dataset.statAction);
  const mapModeButton = event.target.closest("[data-map-mode]");
  if (mapModeButton) setMapMode(mapModeButton.dataset.mapMode);
  if (event.target.closest("[data-open-modal]")) openModal();
  if (event.target.closest("[data-close-modal]")) closeModal();
  if (event.target.closest("[data-open-technical]")) openTechnicalModal();
  if (event.target.closest("[data-close-technical]")) closeTechnicalModal();
});
elements.modal.addEventListener("click", (event) => {
  if (event.target === elements.modal) closeModal();
});
elements.technicalModal.addEventListener("click", (event) => {
  if (event.target === elements.technicalModal) closeTechnicalModal();
});
elements.confirmModal.addEventListener("click", (event) => {
  if (event.target === elements.confirmModal) settleConfirmation(false);
});
elements.confirmCancel.addEventListener("click", () => settleConfirmation(false));
elements.confirmAccept.addEventListener("click", () => settleConfirmation(true));
elements.shareCardModal.addEventListener("click", (event) => {
  if (event.target === elements.shareCardModal) closeShareCardPreview();
});
elements.shareCardClose.addEventListener("click", closeShareCardPreview);
elements.shareCardModal.querySelectorAll("[data-close-share-card]").forEach((button) => {
  button.addEventListener("click", closeShareCardPreview);
});
elements.shareCardDownload.addEventListener("click", downloadShareCard);
elements.shareCardSend.addEventListener("click", shareShareCard);
elements.shareCardWhatsApp.addEventListener("click", () => handleShareCardChannel("whatsapp"));
elements.shareCardFacebook.addEventListener("click", () => handleShareCardChannel("facebook"));
elements.shareCardInstagram.addEventListener("click", () => handleShareCardChannel("instagram"));
document.addEventListener("keydown", (event) => {
  if (elements.photoLightbox.open && event.key === "ArrowLeft") {
    event.preventDefault();
    showAdjacentLightboxPhoto(-1);
    return;
  }
  if (elements.photoLightbox.open && event.key === "ArrowRight") {
    event.preventDefault();
    showAdjacentLightboxPhoto(1);
    return;
  }
  if (event.key === "Escape") {
    if (elements.photoLightbox.open) {
      event.preventDefault();
      closePhotoLightbox();
      return;
    }
    closeModal();
    closeTechnicalModal();
    settleConfirmation(false);
    closeShareCardPreview();
    closeFilterMenu();
    closeSortMenu();
    document.querySelector("#font-menu").open = false;
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    elements.search.focus();
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "n") {
    event.preventDefault();
    openModal();
  }
});
elements.form.addEventListener("submit", handleSubmit);
elements.form.elements.address.addEventListener("input", handleAddressInput);
elements.form.elements.address.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideAddressSuggestions();
  if (event.key === "ArrowDown" && !elements.addressSuggestions.hidden) {
    event.preventDefault();
    elements.addressSuggestions.querySelector("[data-address-suggestion]")?.focus();
  }
  if (event.key === "Enter" && !elements.addressSuggestions.hidden) {
    event.preventDefault();
    elements.addressSuggestions.querySelector("[data-address-suggestion]")?.click();
  }
});
elements.addressSuggestions.addEventListener("click", (event) => {
  const suggestion = event.target.closest("[data-address-suggestion]");
  if (suggestion) chooseAddressSuggestion(Number(suggestion.dataset.addressSuggestion));
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".address-autocomplete")) hideAddressSuggestions();
});
elements.worldClockAddToggle.addEventListener("click", () => toggleWorldClockForm(elements.worldClockForm.hidden));
elements.worldClockCancel.addEventListener("click", () => toggleWorldClockForm(false));
elements.worldClockCity.addEventListener("input", scheduleWorldClockLocationSearch);
elements.worldClockCountry.addEventListener("input", scheduleWorldClockLocationSearch);
elements.worldClockCity.addEventListener("keydown", handleWorldClockCityKeydown);
elements.worldClockCitySuggestions.addEventListener("click", handleWorldClockCitySuggestionClick);
elements.worldClockCitySuggestions.addEventListener("keydown", handleWorldClockSuggestionKeydown);
elements.worldClockForm.addEventListener("submit", handleWorldClockFormSubmit);
elements.worldClockGrid.addEventListener("click", handleWorldClockGridClick);
document.addEventListener("click", (event) => {
  if (!event.target.closest(".world-clock-city-autocomplete")) hideWorldClockCitySuggestions();
});
elements.addPhotoLinkButton.addEventListener("click", addPhotoLink);
elements.form.elements.imageUrl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addPhotoLink();
  }
});
elements.imageFile.addEventListener("change", importPhotos);
elements.photoEditorGallery.addEventListener("click", handlePhotoEditorGalleryClick);
elements.photoEditorGallery.addEventListener("pointerover", handlePhotoPreviewPointerOver);
elements.photoEditorGallery.addEventListener("pointerout", handlePhotoPreviewPointerOut);
elements.clearGalleryButton.addEventListener("click", () => {
  photoImportToken += 1;
  photoImportInProgress = false;
  elements.saveButton.disabled = false;
  editorPhotos = [];
  elements.imageFile.value = "";
  elements.form.elements.imageUrl.value = "";
  renderPhotoEditor();
  showFormError("");
});
elements.list.addEventListener("click", handleListClick);
elements.flatMapMarkers.addEventListener("click", (event) => {
  const marker = event.target.closest("[data-flat-listing-id]");
  if (marker) openListingFromMap(marker.dataset.flatListingId);
});
elements.flatMapMarkers.addEventListener("pointerover", (event) => {
  const marker = event.target.closest("[data-flat-listing-id]");
  if (!marker) return;
  const listing = listings.find((item) => item.id === marker.dataset.flatListingId);
  if (listing) renderMapTooltip(listing);
});
elements.flatMapMarkers.addEventListener("pointerout", (event) => {
  const marker = event.target.closest("[data-flat-listing-id]");
  if (!marker || event.relatedTarget?.closest?.("[data-flat-listing-id]")) return;
  scheduleMapTooltipHide();
});
elements.tooltip.addEventListener("mouseenter", () => window.clearTimeout(tooltipHideTimer));
elements.tooltip.addEventListener("mouseleave", () => {
  elements.tooltip.style.display = "none";
});
elements.tooltip.addEventListener("click", (event) => {
  const button = event.target.closest("[data-map-tooltip-listing]");
  if (button) openListingFromMap(button.dataset.mapTooltipListing);
});
elements.globeRotationButton.addEventListener("click", () => {
  if (!globe) return;
  globeRotationPaused = !globeRotationPaused;
  globe.controls().autoRotate = !globeRotationPaused;
  updateGlobeRotationButton();
});
elements.list.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-listing-id]")) {
    event.preventDefault();
    setSelected(event.target.dataset.listingId);
  }
});
elements.search.addEventListener("input", renderList);
elements.detail.addEventListener("change", handleDetailChange);
elements.detail.addEventListener("click", handleDetailClick);
elements.detail.addEventListener("pointerover", handlePhotoPreviewPointerOver);
elements.detail.addEventListener("pointerout", handlePhotoPreviewPointerOut);
elements.photoLightboxClose.addEventListener("click", closePhotoLightbox);
elements.photoLightboxPrevious.addEventListener("click", () => showAdjacentLightboxPhoto(-1));
elements.photoLightboxNext.addEventListener("click", () => showAdjacentLightboxPhoto(1));
elements.photoLightbox.addEventListener("click", (event) => {
  if (event.target === elements.photoLightbox) closePhotoLightbox();
});
elements.photoLightbox.addEventListener("close", () => {
  hidePhotoHoverPreview();
  lightboxPhotos = [];
  lightboxPhotoIndex = 0;
  lightboxPhotoTitle = "";
  elements.photoLightboxStage.classList.remove("has-multiple");
  elements.photoLightboxPrevious.hidden = true;
  elements.photoLightboxNext.hidden = true;
  elements.photoLightboxImage.removeAttribute("src");
  elements.photoLightboxImage.alt = "";
  elements.photoLightboxCaption.textContent = "";
  if (photoLightboxTrigger?.isConnected) photoLightboxTrigger.focus();
  photoLightboxTrigger = null;
});
document.querySelectorAll(".region-pill").forEach((button) => button.addEventListener("click", () => setRegion(button.dataset.region)));
document.querySelectorAll(".filter-chip").forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.statusFilter;
  renderList();
  closeFilterMenu();
}));
elements.mapZoomIn.addEventListener("click", () => zoomMap(1));
elements.mapZoomOut.addEventListener("click", () => zoomMap(-1));
elements.flatMapSurface.addEventListener("pointerdown", handleFlatMapPointerDown);
elements.flatMapSurface.addEventListener("pointermove", handleFlatMapPointerMove);
elements.flatMapSurface.addEventListener("pointerup", handleFlatMapPointerEnd);
elements.flatMapSurface.addEventListener("pointercancel", handleFlatMapPointerEnd);
elements.filterMenuButton.addEventListener("click", () => {
  const isOpening = elements.filterRow.hidden;
  closeSortMenu();
  if (isOpening) {
    elements.filterRow.hidden = false;
    elements.filterMenuButton.setAttribute("aria-expanded", "true");
    elements.filterMenuButton.setAttribute("aria-label", "Masquer les filtres");
    elements.filterMenuButton.setAttribute("aria-label", "Masquer les filtres");
  } else closeFilterMenu();
});
elements.sortMenuButton.addEventListener("click", () => {
  const isOpening = elements.sortMenu.hidden;
  closeFilterMenu();
  elements.sortMenu.hidden = !isOpening;
  elements.sortMenuButton.setAttribute("aria-expanded", String(isOpening));
});
elements.sortMenu.querySelectorAll("[data-sort-order]").forEach((button) => button.addEventListener("click", () => {
  sortNewestFirst = button.dataset.sortOrder === "newest";
  renderList();
  closeSortMenu();
  updateSortButton();
}));
document.addEventListener("click", (event) => {
  if (!event.target.closest(".panel-popover-anchor")) {
    closeFilterMenu();
    closeSortMenu();
  }
});
document.querySelector("#reset-view").addEventListener("click", () => {
  if (activeMapMode === "tilted") setMapMode("flat");
  if (activeMapMode !== "globe") {
    setFlatMapScale(1);
    setFlatMapOffset(0, 0);
  }
  setRegion("all");
  if (globe && activeMapMode === "globe") globe.pointOfView({ lat: 22, lng: 6, altitude: 2.05 }, 900);
});
document.querySelector("#export-button").addEventListener("click", exportData);
elements.calendarExportButton.addEventListener("click", exportCalendarICS);
elements.shareListingSelector.addEventListener("change", () => {
  shareListingId = elements.shareListingSelector.value;
});
elements.calendarShareMenu.addEventListener("click", (event) => {
  const button = event.target.closest("[data-calendar-share]");
  if (button) handleCalendarShare(button.dataset.calendarShare);
});
document.addEventListener("click", (event) => {
  if (!elements.calendarShareMenu.contains(event.target)) elements.calendarShareMenu.open = false;
});
elements.themeToggle.addEventListener("click", () => {
  const theme = document.body.dataset.theme === "dark" ? "light" : "dark";
  applyColorTheme(theme);
  elements.themeStatus.textContent = "";
  try {
    localStorage.setItem(COLOR_THEME_KEY, theme);
    scheduleAccountSync();
  } catch {
    elements.themeStatus.textContent = "Le thème a changé, mais ce navigateur ne peut pas mémoriser ton choix.";
  }
});
elements.backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
});
window.addEventListener("scroll", updateBackToTop, { passive: true });
window.addEventListener("resize", () => setFlatMapOffset(flatMapOffsetX, flatMapOffsetY));
elements.targetDate.addEventListener("change", () => {
  if (!validDate(elements.targetDate.value)) {
    elements.calendarError.textContent = "Choisis une date valide pour ton calendrier.";
    elements.calendarError.classList.add("visible");
    elements.targetDate.value = calendar.targetDate;
    return;
  }
  calendar.targetDate = elements.targetDate.value;
  saveCalendar();
  renderCalendar();
});
elements.eventForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(elements.eventForm);
  const title = String(formData.get("title") || "").trim();
  const date = String(formData.get("date") || "");
  const kind = String(formData.get("kind") || "");
  const notes = String(formData.get("notes") || "").trim();
  if (!title || !validDate(date) || !EVENT_KINDS[kind]) {
    elements.calendarError.textContent = "Ajoute un nom, une date et un type d’étape valides.";
    elements.calendarError.classList.add("visible");
    return;
  }
  calendar.events.push({
    id: crypto.randomUUID(),
    title,
    date,
    kind,
    notes,
    listingId: String(formData.get("listingId") || ""),
    done: false,
  });
  saveCalendar();
  elements.eventForm.reset();
  renderCalendar();
});
elements.eventTimeline.addEventListener("click", (event) => {
  const toggleButton = event.target.closest("[data-event-toggle]");
  const deleteButton = event.target.closest("[data-event-delete]");
  const listingButton = event.target.closest("[data-listing-select]");
  if (toggleButton) {
    const item = calendar.events.find((entry) => entry.id === toggleButton.dataset.eventToggle);
    if (!item) return;
    item.done = !item.done;
    saveCalendar();
    renderCalendar();
  } else if (deleteButton) {
    calendar.events = calendar.events.filter((entry) => entry.id !== deleteButton.dataset.eventDelete);
    saveCalendar();
    renderCalendar();
  } else if (listingButton) {
    setSelected(listingButton.dataset.listingSelect);
    document.querySelector("#details-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
});
elements.checklist.addEventListener("change", (event) => {
  const checkbox = event.target.closest("[data-task-toggle]");
  if (!checkbox) return;
  const task = calendar.tasks.find((item) => item.id === checkbox.dataset.taskToggle);
  if (!task) return;
  task.done = checkbox.checked;
  saveCalendar();
  renderCalendar();
});
elements.checklist.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-task-delete]");
  if (!deleteButton) return;
  calendar.tasks = calendar.tasks.filter((task) => task.id !== deleteButton.dataset.taskDelete);
  saveCalendar();
  renderCalendar();
});
elements.eventTimelineToggle.addEventListener("click", () => {
  calendarEventsExpanded = !calendarEventsExpanded;
  renderEventTimeline();
});
elements.checklistToggle.addEventListener("click", () => {
  preparationTasksExpanded = !preparationTasksExpanded;
  renderChecklist();
});
elements.taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = elements.taskForm.elements.title;
  const title = input.value.trim();
  if (!title) return;
  calendar.tasks.push({ id: crypto.randomUUID(), title, done: false, starter: false });
  saveCalendar();
  elements.taskForm.reset();
  renderCalendar();
  input.focus();
});
elements.profileButton.addEventListener("click", () => openAccountWorkspace("profile"));
elements.accountCacheLogin.addEventListener("click", () => openAccountWorkspace("security"));
elements.accountModal.addEventListener("click", (event) => {
  if (event.target === elements.accountModal) closeAccountWorkspace();
});
elements.accountModal.querySelectorAll("[data-close-account]").forEach((button) => {
  button.addEventListener("click", closeAccountWorkspace);
});
elements.accountModal.querySelectorAll("[data-account-view]").forEach((button) => {
  button.addEventListener("click", () => setAccountView(button.dataset.accountView));
});
elements.accountModal.querySelectorAll("[data-account-mode]").forEach((button) => {
  button.addEventListener("click", () => updateAccountMode(button.dataset.accountMode));
});
document.querySelectorAll("[data-password-toggle]").forEach((button) => {
  const input = document.getElementById(button.getAttribute("aria-controls"));
  if (!(input instanceof HTMLInputElement)) return;
  button.addEventListener("click", () => {
    const showPassword = input.type === "password";
    input.type = showPassword ? "text" : "password";
    button.setAttribute("aria-pressed", String(showPassword));
    button.setAttribute("aria-label", showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe");
  });
});
elements.accountForm.addEventListener("submit", handleAccountFormSubmit);
elements.accountPasswordChangeForm.addEventListener("submit", handlePasswordChange);
elements.accountRecoveryRotateForm.addEventListener("submit", handleRecoveryCodeRotation);
elements.accountSessionsList.addEventListener("click", handleAccountSessionListClick);
elements.accountRevokeOtherSessions.addEventListener("click", revokeOtherAccountSessions);
elements.accountDeleteForm.addEventListener("submit", handleAccountDeletion);
elements.accountLogout.addEventListener("click", logoutAccount);
elements.accountCopyRecovery.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(elements.accountRecoveryCodeValue.textContent);
    elements.accountSecurityStatus.textContent = "Code copié. Garde-le séparément de ton mot de passe.";
  } catch {
    elements.accountSecurityStatus.textContent = "La copie automatique est refusée par le navigateur. Sélectionne le code et copie-le manuellement.";
  }
});
elements.resourceFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-resource-filter]");
  if (button) renderHousingResources(button.dataset.resourceFilter);
});
elements.resourceGrid.addEventListener("change", (event) => {
  const checkbox = event.target.closest("[data-resource-track]");
  if (checkbox) toggleResourceTracking(checkbox.dataset.resourceTrack, checkbox.checked);
});
elements.travelCountrySearch.addEventListener("input", () => {
  renderTravelCountryTips(elements.travelCountrySearch.value);
});
elements.profileForm.addEventListener("submit", updateProfileFromForm);
elements.profileAvatarChoices.addEventListener("click", (event) => {
  const button = event.target.closest("[data-profile-avatar]");
  if (!button) return;
  profileDraftAvatar = { kind: "preset", value: button.dataset.profileAvatar };
  elements.profileAvatarFile.value = "";
  elements.profileAvatarStatus.textContent = "Avatar choisi. Enregistre ton espace pour le garder.";
  renderProfileAvatarChoices();
});
elements.profileAvatarFile.addEventListener("change", () => prepareProfileAvatar(elements.profileAvatarFile.files?.[0]));
elements.profileAddTemplate.addEventListener("click", () => {
  const templates = collectProfileTemplates();
  if (templates.length >= 20) {
    elements.profileStatus.textContent = "Tu peux garder jusqu’à 20 modèles de message.";
    return;
  }
  templates.push({
    id: crypto.randomUUID(),
    name: "Nouveau modèle",
    body: "Bonjour {{prenom}},\n\n",
  });
  renderProfileTemplates(templates);
  elements.profileTemplates.querySelector(".profile-template-card:last-child [data-profile-template-name]").focus();
});
elements.profileTemplates.addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-profile-template-delete]");
  if (!deleteButton) return;
  const templates = collectProfileTemplates();
  if (templates.length <= 1) {
    elements.profileStatus.textContent = "Garde au moins un modèle pour préparer tes messages.";
    return;
  }
  const template = templates.find((item) => item.id === deleteButton.dataset.profileTemplateDelete);
  if (!template) return;
  const confirmed = await requestConfirmation(`Le modèle « ${template.name} » sera supprimé de ton espace.`, "On retire ce modèle ?");
  if (!confirmed) return;
  renderProfileTemplates(templates.filter((item) => item.id !== template.id));
});
elements.profileIdFile.addEventListener("change", () => {
  const file = elements.profileIdFile.files?.[0];
  elements.saveProfileId.disabled = !file || file.size > 15 * 1024 * 1024;
  if (!file) return;
  elements.profileIdStatus.textContent = file.size > 15 * 1024 * 1024
    ? "Le fichier doit faire 15 Mo ou moins."
    : `${file.name} est prêt à être chiffré sur cet appareil.`;
});
elements.saveProfileId.addEventListener("click", savePrivateIdentityDocument);
elements.downloadProfileId.addEventListener("click", downloadPrivateIdentityDocument);
elements.deleteProfileId.addEventListener("click", deletePrivateIdentityDocument);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeAccountWorkspace();
});
document.querySelectorAll("[data-font-theme]").forEach((button) => button.addEventListener("click", () => {
  const theme = button.dataset.fontTheme;
  if (!FONT_THEMES.includes(theme)) return;
  document.body.dataset.fontTheme = theme;
  document.querySelectorAll("[data-font-theme]").forEach((choice) => choice.setAttribute("aria-pressed", String(choice === button)));
  const fontMenu = button.closest("#font-menu");
  if (fontMenu) fontMenu.open = false;
  try {
    localStorage.setItem(FONT_THEME_KEY, theme);
    scheduleAccountSync();
  } catch {
    elements.calendarError.textContent = "Le choix de ton ambiance ne peut pas être sauvegardé dans ce navigateur.";
    elements.calendarError.classList.add("visible");
  }
}));
window.addEventListener("resize", () => {
  if (globe && activeMapMode === "globe") globe.width(document.querySelector(".globe-wrap").clientWidth).height(document.querySelector(".globe-wrap").clientHeight);
  renderFlatMapMarkers();
});

updateHeaderAvatar();
updateAccountButton();
renderHousingResources();
renderTravelCountryTips();
populateWorldClockCountries();
renderWorldClocks();
document.querySelectorAll("[data-destination-image]").forEach((image) => {
  image.addEventListener("error", () => {
    image.hidden = true;
    image.parentElement.classList.add("image-fallback");
  }, { once: true });
});
renderAll();
renderCalendar();
loadColorTheme();
void initializeAccountSession();
function updateActiveNavigation() {
  const activeHash = location.hash && location.hash !== "#" ? location.hash : "#dashboard";
  document.querySelectorAll(".top-nav .nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === activeHash);
  });
}
window.addEventListener("hashchange", updateActiveNavigation);
updateActiveNavigation();
try {
  const savedTheme = readStoredValue(FONT_THEME_KEY, LEGACY_STORAGE_KEYS.fontTheme);
  const selectedTheme = FONT_THEMES.includes(savedTheme) ? savedTheme : "tender";
  document.body.dataset.fontTheme = selectedTheme;
  document.querySelectorAll("[data-font-theme]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.fontTheme === selectedTheme));
  });
} catch {
  document.body.dataset.fontTheme = "tender";
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    renderCountdown();
    updateWorldClocks();
    void refreshWorldClockWeather();
  }
});
tickCountdown();
updateWorldClocks();
window.setInterval(updateWorldClocks, 1000);
void refreshWorldClockWeather();
window.setInterval(() => { void refreshWorldClockWeather(); }, WORLD_CLOCK_WEATHER_REFRESH_INTERVAL);
updateBackToTop();
initStreetMap();
initGlobe();
