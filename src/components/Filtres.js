import { CATEGORIES, VILLES, MONTANTS } from "../constants";

function Filtres({ filtres, onChange }) {
  return (
    <form className="filtres" onSubmit={(event) => event.preventDefault()}>
      <strong>Filtrer :</strong>

      <select name="categorie" value={filtres.categorie} onChange={onChange} aria-label="Catégorie">
        <option value="">Catégorie</option>
        {CATEGORIES.map((c) => (
          <option key={c.slug} value={c.slug}>{c.nom}</option>
        ))}
      </select>

      <select name="ville" value={filtres.ville} onChange={onChange} aria-label="Ville">
        <option value="">Ville</option>
        {VILLES.map((ville) => <option key={ville}>{ville}</option>)}
      </select>

      <select name="montant" value={filtres.montant} onChange={onChange} aria-label="Montant">
        <option value="">Montant</option>
        {MONTANTS.map((m) => (
          <option key={m.valeur} value={m.valeur}>{m.libelle}</option>
        ))}
      </select>

      <input type="search" name="recherche" value={filtres.recherche} onChange={onChange} placeholder="Recherche 🔎" aria-label="Recherche" />
    </form>
  );
}

export default Filtres;
