import { useState } from "react";
import { useNavigate } from "react-router-dom";

const FORMULAIRE_VIDE = { nom: "", lieu: "", numero: "", description: "", prix: "" };
const PHOTOS_VIDES = [null, null, null]; // 3 emplacements de photo, comme la maquette

// Retourne un objet { champ: "message d'erreur" } (vide si le formulaire est valide)
const validateForm = (data, photos) => {
  const tempErrors = {};

  if (data.nom.trim().length < 3) tempErrors.nom = "Entrez le nom du produit.";
  if (!data.lieu.trim()) tempErrors.lieu = "Entrez la ville.";
  if (!/^(\+212|0)[5-7]\d{8}$/.test(data.numero.replace(/\s/g, ""))) {
    tempErrors.numero = "Numéro invalide (ex : 0612345678).";
  }
  if (data.description.trim().length < 10) tempErrors.description = "Décrivez votre produit (10 caractères minimum).";
  if (!(Number(data.prix) > 0)) tempErrors.prix = "Entrez un prix supérieur à 0.";
  if (!photos.some(Boolean)) tempErrors.photos = "Ajoutez au moins une photo.";

  return tempErrors;
};

function IconeAppareilPhoto() {
  return (
    <svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true">
      <path d="M9 4 7.5 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L15 4z" fill="currentColor" />
      <circle cx="12" cy="13" r="3.5" fill="#fff" />
    </svg>
  );
}

function Annonce({ onPublier }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(FORMULAIRE_VIDE);
  const [photos, setPhotos] = useState(PHOTOS_VIDES);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handlePhoto = (index, event) => {
    const fichier = event.target.files[0];
    if (!fichier) return;
    const adresse = URL.createObjectURL(fichier); // adresse temporaire pour afficher la photo choisie
    setPhotos((prevPhotos) => prevPhotos.map((photo, i) => (i === index ? adresse : photo)));
  };

  const handleReset = () => {
    setFormData(FORMULAIRE_VIDE);
    setPhotos(PHOTOS_VIDES);
    setErrors({});
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationResults = validateForm(formData, photos);
    setErrors(validationResults);
    if (Object.keys(validationResults).length > 0) return;

    const description = formData.description.trim();
    const annonce = {
      id: Date.now(),
      nom: formData.nom.trim(),
      detail: description.length > 40 ? `${description.slice(0, 40)}…` : description,
      description,
      prix: Number(formData.prix),
      categorie: "",
      ville: formData.lieu.trim(),
      vendeur: "Moi",
      vedette: false,
      images: photos.filter(Boolean),
      contact: { nom: "Moi", prenom: "—", email: "—", telephone: formData.numero.trim() },
    };

    onPublier(annonce);
    navigate(`/produit/${annonce.id}`);
  };

  return (
    <form className="annonce" onSubmit={handleSubmit} noValidate>
      <aside className="annonce-cote">
        <label className="champ-annonce">
          Nom de produit :
          <input name="nom" value={formData.nom} onChange={handleChange} placeholder="EX: IPHONE 15 PRO" />
          {errors.nom && <small>{errors.nom}</small>}
        </label>
        <label className="champ-annonce">
          Lieu :
          <input name="lieu" value={formData.lieu} onChange={handleChange} placeholder="EX: Casablanca" />
          {errors.lieu && <small>{errors.lieu}</small>}
        </label>
        <label className="champ-annonce">
          Numéro :
          <input name="numero" value={formData.numero} onChange={handleChange} placeholder="EX: 06..." />
          {errors.numero && <small>{errors.numero}</small>}
        </label>
        <label className="champ-annonce">
          Ajouter une description :
          <textarea name="description" rows={7} value={formData.description} onChange={handleChange} placeholder="Décrivez votre produit ..." />
          {errors.description && <small>{errors.description}</small>}
        </label>
      </aside>

      <div className="annonce-main">
        <div className="annonce-titre">
          <h1>Ajouter une nouvelle annonce</h1>
          <button type="button" className="btn rouge petit" onClick={() => navigate(-1)}>Quitter</button>
        </div>

        <div className="photos">
          {photos.map((photo, index) => (
            <label key={index} className="photo">
              <input type="file" accept="image/*" hidden onChange={(event) => handlePhoto(index, event)} />
              {photo ? (
                <img src={photo} alt={`Photo ${index + 1}`} />
              ) : (
                <>
                  <IconeAppareilPhoto />
                  <span>Ajouter une photo</span>
                </>
              )}
            </label>
          ))}
        </div>
        {errors.photos && <p className="erreur-texte">{errors.photos}</p>}

        <label className="prix-champ">
          <strong>Ajouter un prix :</strong>
          <span>
            <input name="prix" type="number" min="0" value={formData.prix} onChange={handleChange} placeholder="00.00" />
            <em>DH</em>
          </span>
        </label>
        {errors.prix && <p className="erreur-texte">{errors.prix}</p>}

        <div className="annonce-actions">
          <button type="button" className="btn-ovale clair" onClick={handleReset}>Annuler</button>
          <button type="submit" className="btn-ovale sombre">Publier</button>
        </div>
      </div>
    </form>
  );
}

export default Annonce;
