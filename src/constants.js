export const CATEGORIES = [
  { slug: "vetements", nom: "Vêtements" },
  { slug: "electronique", nom: "Électronique" },
  { slug: "voitures-motos", nom: "Voitures et motos" },
  { slug: "sports", nom: "Sports" },
];

export const REGIONS = {
  "Casablanca-Settat": ["Casablanca", "Mohammedia", "Settat", "El Jadida"],
  "Rabat-Salé-Kénitra": ["Rabat", "Salé", "Kénitra"],
  "Marrakech-Safi": ["Marrakech", "Safi", "Essaouira"],
  "Fès-Meknès": ["Fès", "Meknès"],
  "Tanger-Tétouan-Al Hoceïma": ["Tanger", "Tétouan"],
  "Souss-Massa": ["Agadir", "Taroudant"],
};

export const VILLES = ["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir"];

export const MONTANTS = [
  { valeur: "moins-3000", libelle: "Moins de 3 000 DH", min: 0, max: 3000 },
  { valeur: "3000-10000", libelle: "3 000 à 10 000 DH", min: 3000, max: 10000 },
  { valeur: "plus-10000", libelle: "Plus de 10 000 DH", min: 10000, max: Infinity },
];

export const MODES_PAIEMENT = ["Carte crédit", "Apple Pay", "Google Pay", "Paiement à la livraison"];

export const CODE_PROMO = "ZXc12y";
export const REDUCTION = 41; 
export const PANIER_INITIAL = [
  { id: 1, quantite: 1 },
  { id: 5, quantite: 3 },
];

export const COMMENTAIRES_INITIAUX = [
  { auteur: "Alex10", texte: "Prix fixe ?" },
  { auteur: "James balde", texte: "acceptez -vous reprise ?" },
  { auteur: "Butterfly", texte: "Cette article est toujours disponible ?" },
];
