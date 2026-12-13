import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CarteProduit from "../components/CarteProduit";
import Filtres from "../components/Filtres";
import { MONTANTS } from "../constants";

function Boutique({ produits, categorie = "" }) {
  const navigate = useNavigate();
  const [filtres, setFiltres] = useState({ ville: "", montant: "", recherche: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "categorie") {
      navigate(value ? `/categorie/${value}` : "/boutique");
      return;
    }
    setFiltres((prevState) => ({ ...prevState, [name]: value }));
  };

  const montant = MONTANTS.find((m) => m.valeur === filtres.montant);
  const recherche = filtres.recherche.trim().toLowerCase();

  const resultats = produits.filter(
    (produit) =>
      (!categorie || produit.categorie === categorie) &&
      (!filtres.ville || produit.ville === filtres.ville) &&
      (!montant || (produit.prix >= montant.min && produit.prix <= montant.max)) &&
      produit.nom.toLowerCase().includes(recherche)
  );

  return (
    <>
      <Filtres filtres={{ ...filtres, categorie }} onChange={handleChange} />
      <section className="panneau grille-4">
        {resultats.map((produit) => <CarteProduit key={produit.id} produit={produit} />)}
        {resultats.length === 0 && <p className="vide">Aucun produit ne correspond à votre recherche.</p>}
      </section>
    </>
  );
}

export default Boutique;
