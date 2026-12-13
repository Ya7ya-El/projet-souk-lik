import { Link } from "react-router-dom";
import CarteProduit from "../components/CarteProduit";
import { CODE_PROMO, REDUCTION } from "../constants";

function Promos({ produits }) {
  return (
    <>
      <section className="banniere">
        <h1>-{REDUCTION}% sur votre commande</h1>
        <p>Utilisez le code <strong>{CODE_PROMO}</strong> lors de la validation.</p>
        <div className="actions centre">
          <Link to="/panier" className="btn vert">Voir mon panier</Link>
        </div>
      </section>
      <section className="panneau grille-4">
        {produits.slice(0, 4).map((produit) => <CarteProduit key={produit.id} produit={produit} />)}
      </section>
    </>
  );
}

export default Promos;
