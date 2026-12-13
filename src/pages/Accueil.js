import { useNavigate } from "react-router-dom";
import CarteProduit from "../components/CarteProduit";

function Accueil({ produits }) {
  const navigate = useNavigate();
  const vedettes = produits.filter((produit) => produit.vedette);

  return (
    <div className="accueil">
      <section className="panneau grille-3">
        {vedettes.map((produit) => <CarteProduit key={produit.id} produit={produit} />)}
      </section>

      <aside className="cadeau">
        <div className="noeud" aria-hidden="true"><i /><i /><b /></div>
        <h2>Promos</h2>
        <button onClick={() => navigate("/promos")}>Découvrir</button>
      </aside>
    </div>
  );
}

export default Accueil;
