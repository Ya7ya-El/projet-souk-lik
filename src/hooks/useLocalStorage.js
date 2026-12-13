import { useState, useEffect } from "react";

/**
 * Hook personnalisé : un state sauvegardé automatiquement dans le localStorage.
 * @param {string} cle - nom de la clé dans le localStorage
 * @param {any} valeurInitiale - valeur utilisée s'il n'y a encore rien de sauvegardé
 * @returns {{ valeur: any, setValeur: Function }}
 */
function useLocalStorage(cle, valeurInitiale) {
  const [valeur, setValeur] = useState(() => {
    try {
      const sauvegarde = localStorage.getItem(cle);
      return sauvegarde ? JSON.parse(sauvegarde) : valeurInitiale;
    } catch {
      return valeurInitiale; // localStorage indisponible ou contenu illisible
    }
  });

  // Sauvegarde à chaque changement de la valeur
  useEffect(() => {
    try {
      localStorage.setItem(cle, JSON.stringify(valeur));
    } catch {
      // stockage plein ou bloqué : l'application continue de fonctionner en mémoire
    }
  }, [cle, valeur]);

  return { valeur, setValeur };
}

export default useLocalStorage;
