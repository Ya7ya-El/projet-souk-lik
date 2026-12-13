import { useState, useEffect } from "react";

/**
 * Hook personnalisé : récupère des données JSON avec fetch.
 * @param {string} url - adresse de l'API (ou du fichier JSON)
 * @returns {{ data: any, loading: boolean, error: Error | null }}
 */
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let actif = true; 

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((json) => actif && setData(json))
      .catch((err) => actif && setError(err))
      .finally(() => actif && setLoading(false));

    return () => {
      actif = false;
    };
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
