export const formaterPrix = (prix) =>
  `${prix.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} DH`;
