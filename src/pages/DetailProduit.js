import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Galerie from "../components/Galerie";
import Commentaires from "../components/Commentaires";
import { formaterPrix } from "../utils/format";

function DetailProduit({ produit, commentaires, onCommenter, onAjouter }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const { contact } = produit;
  const infosVendeur = [
    ["Nom", contact.nom],
    ["Prénom", contact.prenom],
    ["e-mail", contact.email],
    ["Numéro", contact.telephone],
    ["Lieu", produit.ville],
  ];

  const handleAjouter = () => {
    onAjouter(produit.id);
    setMessage("Produit ajouté au panier ✓");
  };

  return (
    <section className="detail-page">
      <h1 className="titre-page">{produit.nom}</h1>

      <div className="detail-grille">
        <div className="cadre">
          <div className="detail-haut">
            <Galerie images={produit.images} alt={produit.nom} />
            <div>
              <h2>Description :</h2>
              <div className="desc-box">
                <p>{produit.description}</p>
                <ul>
                  <li>{produit.detail}</li>
                  <li>Ville : {produit.ville}</li>
                </ul>
                <p className="prix grand">{formaterPrix(produit.prix)}</p>
              </div>
            </div>
          </div>

          <h2>Les informations de vendeur :</h2>
          <dl className="infos-vendeur">
            {infosVendeur.map(([label, valeur]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{valeur}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Commentaires commentaires={commentaires} onCommenter={onCommenter} />
      </div>

      <div className="actions centre">
        <button className="btn bleu" onClick={handleAjouter}>Ajouter au panier</button>
        <button className="btn gris" onClick={() => navigate(-1)}>Retour</button>
      </div>
      <p role="status" className="succes" style={{ textAlign: "center" }}>{message}</p>
    </section>
  );
}

export default DetailProduit;
