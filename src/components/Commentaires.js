import { useState } from "react";

function Commentaires({ commentaires, onCommenter }) {
  const [texte, setTexte] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!texte.trim()) return;
    onCommenter(texte.trim());
    setTexte("");
  };

  return (
    <aside className="cadre commentaires">
      <h2>Commentaires</h2>
      <ul>
        {commentaires.map((c, index) => (
          <li key={index}>
            <span className="avatar grand">{c.auteur[0].toUpperCase()}</span>
            <div>
              <strong>{c.auteur} <span className="verifie">✓</span></strong>
              <p>{c.texte}</p>
            </div>
          </li>
        ))}
      </ul>
      <form className="ajout-commentaire" onSubmit={handleSubmit}>
        <input
          value={texte}
          onChange={(event) => setTexte(event.target.value)}
          placeholder="Ajouter un commentaire"
          aria-label="Ajouter un commentaire"
        />
        <button type="submit" aria-label="Envoyer">➤</button>
      </form>
    </aside>
  );
}

export default Commentaires;
