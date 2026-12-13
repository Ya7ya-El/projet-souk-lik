import { Link, useNavigate } from "react-router-dom";
import { formaterPrix } from "../utils/format";

function Panier({ articles, onChangerQuantite }) {
  const navigate = useNavigate();
  const total = articles.reduce((somme, article) => somme + article.prix * article.quantite, 0);

  return (
    <section>
      <h1 className="titre-page">Panier</h1>

      {articles.length === 0 ? (
        <div className="panneau confirmation">
          <h2>Votre panier est vide</h2>
          <Link to="/boutique" className="btn vert">Voir la boutique</Link>
        </div>
      ) : (
        <div className="panneau defile">
          {articles.map((article) => (
            <article key={article.id} className="carte-panier">
              <Link to={`/produit/${article.id}`} className="zoomable">
                <img src={article.images[0]} alt={article.nom} />
              </Link>
              <h3>{article.nom}</h3>
              <p className="desc">{article.description}</p>
              <p className="prix">{formaterPrix(article.prix)}</p>
              <div className="quantite">
                Quantité :
                <button type="button" onClick={() => onChangerQuantite(article.id, -1)} aria-label="Diminuer">−</button>
                {article.quantite}
                <button type="button" onClick={() => onChangerQuantite(article.id, 1)} aria-label="Augmenter">+</button>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="barre-total">
        <button className="btn azur" onClick={() => navigate(-1)}>Retour ↩</button>
        <p className="total">
          Total : <output className="total-champ">{total.toLocaleString("fr-FR")}</output> DH
        </p>
        <button className="btn nuit" disabled={articles.length === 0} onClick={() => navigate("/commande")}>
          Valider
        </button>
      </div>
    </section>
  );
}

export default Panier;
