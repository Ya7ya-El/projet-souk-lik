import { Link } from "react-router-dom";
import Galerie from "./Galerie";
import { formaterPrix } from "../utils/format";

function CarteProduit({ produit }) {
  const lien = `/produit/${produit.id}`;

  return (
    <article className="carte">
      <Galerie images={produit.images} alt={produit.nom} lien={lien} />
      <Link to={lien} className="carte-texte">
        <h3>{produit.nom}</h3>
        <p className="detail">{produit.detail}</p>
        <p className="prix">{formaterPrix(produit.prix)}</p>
        <p className="vendeur">
          <span className="avatar">{produit.vendeur[0]}</span>
          {produit.vendeur}
          <span className="verifie">✓</span>
        </p>
      </Link>
    </article>
  );
}

export default CarteProduit;
