import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import useFetch from "./hooks/useFetch";
import useLocalStorage from "./hooks/useLocalStorage";
import Layout from "./components/Layout";
import Accueil from "./pages/Accueil";
import Boutique from "./pages/Boutique";
import DetailProduit from "./pages/DetailProduit";
import Panier from "./pages/Panier";
import Commande from "./pages/Commande";
import Annonce from "./pages/Annonce";
import Promos from "./pages/Promos";
import NotFound from "./pages/NotFound";
import { CATEGORIES, COMMENTAIRES_INITIAUX, PANIER_INITIAL } from "./constants";

function App() {
 
  const { data: produitsApi, loading, error } = useFetch("/data/produits.json");
  const [annonces, setAnnonces] = useState([]); // annonces publiées pendant la session
  const { valeur: panier, setValeur: setPanier } = useLocalStorage("panier", PANIER_INITIAL);
  const { valeur: commentaires, setValeur: setCommentaires } = useLocalStorage("commentaires", {});

  const produits = [...annonces, ...(produitsApi || [])];

  const articles = panier
    .map((ligne) => ({ ...produits.find((p) => p.id === ligne.id), quantite: ligne.quantite }))
    .filter((article) => article.nom); // ignore les produits introuvables
  const nombreArticles = panier.reduce((somme, ligne) => somme + ligne.quantite, 0);

  const ajouterAuPanier = (id) => {
    setPanier((prevPanier) =>
      prevPanier.some((ligne) => ligne.id === id)
        ? prevPanier.map((ligne) => (ligne.id === id ? { ...ligne, quantite: ligne.quantite + 1 } : ligne))
        : [...prevPanier, { id, quantite: 1 }]
    );
  };

  const changerQuantite = (id, difference) => {
    setPanier((prevPanier) =>
      prevPanier
        .map((ligne) => (ligne.id === id ? { ...ligne, quantite: ligne.quantite + difference } : ligne))
        .filter((ligne) => ligne.quantite > 0)
    );
  };

  const viderPanier = () => setPanier([]);

  const ajouterCommentaire = (id, texte) => {
    setCommentaires((prevCommentaires) => ({
      ...prevCommentaires,
      [id]: [...(prevCommentaires[id] || COMMENTAIRES_INITIAUX), { auteur: "Moi", texte }],
    }));
  };

  const publierAnnonce = (annonce) => setAnnonces((prevAnnonces) => [annonce, ...prevAnnonces]);

  const page = (cle, contenu, simple = false) => (
    <Layout key={cle} nombreArticles={nombreArticles} simple={simple}>
      {contenu}
    </Layout>
  );

  if (loading || error) {
    return page(
      "etat",
      <p className="panneau vide">{loading ? "Chargement des produits..." : `Erreur : ${error.message}`}</p>
    );
  }

  return (
    <Routes>
      <Route path="/" element={page("/", <Accueil produits={produits} />)} />
      <Route path="/boutique" element={page("/boutique", <Boutique produits={produits} />)} />

      {CATEGORIES.map((categorie) => (
        <Route
          key={categorie.slug}
          path={`/categorie/${categorie.slug}`}
          element={page(
            `/categorie/${categorie.slug}`,
            <Boutique produits={produits} categorie={categorie.slug} />
          )}
        />
      ))}

      {produits.map((produit) => (
        <Route
          key={produit.id}
          path={`/produit/${produit.id}`}
          element={page(
            `/produit/${produit.id}`,
            <DetailProduit
              produit={produit}
              commentaires={commentaires[produit.id] || COMMENTAIRES_INITIAUX}
              onCommenter={(texte) => ajouterCommentaire(produit.id, texte)}
              onAjouter={ajouterAuPanier}
            />
          )}
        />
      ))}

      <Route path="/panier" element={page("/panier", <Panier articles={articles} onChangerQuantite={changerQuantite} />)} />
      <Route
        path="/commande"
        element={page(
          "/commande",
          <Commande articles={articles} onChangerQuantite={changerQuantite} onVider={viderPanier} />,
          true
        )}
      />
      <Route path="/annonce" element={page("/annonce", <Annonce onPublier={publierAnnonce} />)} />
      <Route path="/promos" element={page("/promos", <Promos produits={produits} />)} />
      <Route path="*" element={page("/404", <NotFound />)} />
    </Routes>
  );
}

export default App;
