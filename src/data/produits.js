export const categories = [
  { slug: "vetements", nom: "Vêtements" },
  { slug: "electronique", nom: "Électronique" },
  { slug: "voitures-motos", nom: "Voitures et motos" },
  { slug: "sports", nom: "Sports" },
];

export const regions = {
  "Casablanca-Settat": ["Casablanca", "Mohammedia", "Settat", "El Jadida"],
  "Rabat-Salé-Kénitra": ["Rabat", "Salé", "Kénitra"],
  "Marrakech-Safi": ["Marrakech", "Safi", "Essaouira"],
  "Fès-Meknès": ["Fès", "Meknès"],
  "Tanger-Tétouan-Al Hoceïma": ["Tanger", "Tétouan"],
  "Souss-Massa": ["Agadir", "Taroudant"],
  "Laayoune Sakia lhamra": ["Laayoune", "Boujdour", "Tarfaya"]
};

export const villes = ["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir","Laayoune"];

export const CODE_PROMO = "ZXc12y";
export const REDUCTION = 41;

export const formaterPrix = (prix) =>
  `${prix.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} DH`;

const descriptions = {
  1: "Apple iPhone 16 128 GB, puce A18, appareil photo double capteur. Débloqué tout opérateur, livré avec câble de charge.",
  2: "Dacia Sandero diesel, 76 000 km, première main, entretien régulier, papiers à jour. Visite technique valable.",
  3: "Samsung Galaxy S26 Ultra 256 GB, écran AMOLED, quad caméra. Vendu avec sa boîte et son chargeur d'origine.",
  4: "Honda CB1000 Hornet SP en très bon état, révisée récemment, aucun frais à prévoir.",
  5: "Chaussures en cuir véritable, pointure 42, confortables et très peu portées.",
  6: "Téléviseur Samsung OLED 50 pouces avec dalle anti-reflets, télécommande incluse. Image impeccable.",
  7: "iPhone 15 Pro Max en titane, batterie à 91 %, aucune rayure. Vendu avec câble.",
  8: "iPhone 16 Pro Max 256 GB avec boîte et accessoires. Comme neuf.",
  9: "iPhone 13 mini 128 GB, batterie à 87 %. Petit format, parfait état de marche.",
  10: "Samsung Galaxy S23 Plus, 256 GB et 12 GB de RAM. Écran fluide 120 Hz.",
  11: "Samsung Galaxy S25 Ultra, 256 GB et 12 GB de RAM, S Pen inclus.",
  12: "Redmi 14, 256 GB et 8 GB de RAM. Grande batterie, idéal au quotidien.",
  13: "Samsung Galaxy A50, 64 GB et 4 GB de RAM. Fonctionne parfaitement.",
  14: "iPhone 8 Plus, batterie à 79 %. Bon téléphone de secours.",
};

const nomsVendeurs = ["Bellingham", "Alaoui", "Benani", "Tazi", "Idrissi", "Chraibi", "Berrada"];

const p = (id, nom, detail, prix, categorie, ville, vendeur, photos) => ({
  id, nom, detail, prix, categorie, ville, vendeur,
  description: descriptions[id] || detail,
  contact: {
    nom: nomsVendeurs[id % nomsVendeurs.length],
    prenom: vendeur,
    email: `${vendeur.toLowerCase().replace(/\s/g, "")}@gmail.com`,
    telephone: `06 12 ${10 + id} ${20 + id} ${30 + id}`,
  },
  images: [].concat(photos).map((nom) => `/images/${nom}.jpg`),
});

const produits = [
  p(1, "iPhone 16 - 256 GB", "96% Batterie", 9500, "electronique", "Casablanca", "Amine", "iphone16"),
  p(3, "Samsung S26 Ultra 256GB", "Avec boîte", 9650, "electronique", "Rabat", "Yassine", "s26"),
  p(7, "iPhone 15 Pro Max", "91% Batterie", 9200, "electronique", "Marrakech", "Sara", "iphone15promax"),
  p(8, "iPhone 16 Pro Max 256GB", "Avec boîte", 13500, "electronique", "Casablanca", "Hamza", "iphone16promax"),
  p(9, "iPhone 13 mini 128 GB", "87% Batterie", 2700, "electronique", "Fès", "Imane", "iphone13"),
  p(10, "Samsung S23 Plus", "256 GB - 12 GB RAM", 4900, "electronique", "Tanger", "Omar", "s23plus"),
  p(11, "Samsung S25 Ultra", "256 GB 12 GB RAM", 10000, "electronique", "Agadir", "Nada", "s25ultra"),
  p(12, "Redmi 14", "256 GB 8 GB RAM", 1500, "electronique", "Rabat", "Anas", "redmi14"),
  p(13, "Samsung Galaxy A50", "64 GB 4 GB RAM", 900, "electronique", "Casablanca", "Salma", "galaxya50"),
  p(14, "iPhone 8 Plus", "79% Batterie", 800, "electronique", "Marrakech", "Mehdi", "iphone8plus"),
  p(6, 'TV 50" OLED', "Samsung Glare Free", 2900, "electronique", "Casablanca", "Karim", "tv"),
  p(2, "Dacia Sandero - Diesel", "76 000 Km", 96000, "voitures-motos", "Rabat", "Auto Atlas", "dacia"),
  p(4, "Honda CB1000 Hornet SP", "Très bon état", 76000, "voitures-motos", "Agadir", "Reda", "honda"),
  p(5, "Chaussures en cuir original", "Pointure 42", 450, "vetements", "Fès", "SiHmed", "chaussures"),
];

export const lireAnnonces = () => {
  try {
    return JSON.parse(localStorage.getItem("annonces")) || [];
  } catch {
    return [];
  }
};

export const ajouterAnnonce = (annonce) => {
  try {
    localStorage.setItem("annonces", JSON.stringify([annonce, ...lireAnnonces()]));
    return true;
  } catch {
    return false;
  }
};

export const tousLesProduits = () => [...lireAnnonces(), ...produits];

export default produits;
