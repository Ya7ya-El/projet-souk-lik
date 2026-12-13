import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ChampFormulaire from "../components/ChampFormulaire";
import { CODE_PROMO, MODES_PAIEMENT, REDUCTION, REGIONS } from "../constants";
import { formaterPrix } from "../utils/format";

const FORMULAIRE_VIDE = { nom: "", region: "", ville: "", adresse: "", telephone: "" };
const validateForm = (data) => {
  const tempErrors = {};

  if (data.nom.trim().length < 3) tempErrors.nom = "Entrez votre nom complet.";
  if (!data.region) tempErrors.region = "Choisissez une région.";
  if (!data.ville) tempErrors.ville = "Choisissez une ville.";
  if (data.adresse.trim().length < 5) tempErrors.adresse = "Entrez votre adresse.";
  if (!/^(\+212|0)[5-7]\d{8}$/.test(data.telephone.replace(/\s/g, ""))) {
    tempErrors.telephone = "Numéro invalide (ex : 0612345678).";
  }

  return tempErrors;
};

function Commande({ articles, onChangerQuantite, onVider }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(FORMULAIRE_VIDE);
  const [errors, setErrors] = useState({});
  const [paiement, setPaiement] = useState(MODES_PAIEMENT[0]);
  const [code, setCode] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const total = articles.reduce((somme, article) => somme + article.prix * article.quantite, 0);
  const promoValide = code.trim().toLowerCase() === CODE_PROMO.toLowerCase();
  const nouveauPrix = promoValide ? total * (1 - REDUCTION / 100) : total;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
      ...(name === "region" && { ville: "" }),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationResults = validateForm(formData);
    setErrors(validationResults);

    if (Object.keys(validationResults).length === 0) {
      setConfirmation({ nom: formData.nom, montant: nouveauPrix, paiement });
      onVider();
    }
  };

  if (confirmation) {
    return (
      <section className="panneau confirmation">
        <h1>Commande validée ✓</h1>
        <p>Merci {confirmation.nom} !</p>
        <p>Montant : <strong>{formaterPrix(confirmation.montant)}</strong> ({confirmation.paiement})</p>
        <Link to="/" className="btn vert">Retour à l'accueil</Link>
      </section>
    );
  }

  if (articles.length === 0) {
    return (
      <section className="panneau confirmation">
        <h1>Votre panier est vide</h1>
        <Link to="/boutique" className="btn vert">Voir la boutique</Link>
      </section>
    );
  }

  return (
    <form className="commande" onSubmit={handleSubmit} noValidate>
      <div className="colonne">
        <section className="bloc">
          <ChampFormulaire name="nom" label="Nom Complet" value={formData.nom} onChange={handleChange} error={errors.nom} />
          <ChampFormulaire name="region" label="Région" value={formData.region} onChange={handleChange} error={errors.region} options={Object.keys(REGIONS)} />
          <ChampFormulaire name="ville" label="Ville" value={formData.ville} onChange={handleChange} error={errors.ville} options={REGIONS[formData.region] || []} />
          <ChampFormulaire name="adresse" label="Adresse" value={formData.adresse} onChange={handleChange} error={errors.adresse} />
          <ChampFormulaire name="telephone" label="Téléphone" value={formData.telephone} onChange={handleChange} error={errors.telephone} />
        </section>

        <div className="paiement-promo">
          <fieldset className="bloc">
            <legend>Mode de paiement :</legend>
            {MODES_PAIEMENT.map((mode) => (
              <label key={mode} className="radio">
                <input type="radio" name="paiement" checked={paiement === mode} onChange={() => setPaiement(mode)} />
                {mode}
              </label>
            ))}
          </fieldset>

          <section className="bloc resume">
            <label className="code">
              Code promo :
              <input value={code} onChange={(event) => setCode(event.target.value)} placeholder="Entrez le code" />
            </label>
            {promoValide ? (
              <>
                <p className="rose">Réduction : {REDUCTION}%</p>
                <p><del>Total à payer : {formaterPrix(total)}</del></p>
                <p className="rose">Nouveau prix : {formaterPrix(nouveauPrix)}</p>
              </>
            ) : (
              <>
                {code && <p className="rose">Code invalide</p>}
                <p>Total à payer : {formaterPrix(total)}</p>
              </>
            )}
          </section>
        </div>
      </div>

      <div className="colonne">
        <section className="bloc liste">
          {articles.map((article) => (
            <article key={article.id} className="ligne">
              <img src={article.images[0]} alt={article.nom} />
              <div>
                <h3>{article.nom}</h3>
                <div className="quantite">
                  Quantité :
                  <button type="button" onClick={() => onChangerQuantite(article.id, -1)} aria-label="Diminuer">−</button>
                  {article.quantite}
                  <button type="button" onClick={() => onChangerQuantite(article.id, 1)} aria-label="Augmenter">+</button>
                </div>
                <p className="prix">{formaterPrix(article.prix)} x {article.quantite}</p>
              </div>
            </article>
          ))}
        </section>

        <div className="actions centre">
          <button type="button" className="btn rouge" onClick={() => navigate(-1)}>Annuler</button>
          <button type="submit" className="btn vert">Valider</button>
        </div>
      </div>
    </form>
  );
}

export default Commande;
