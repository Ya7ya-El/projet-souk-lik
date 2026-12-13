import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

const LIENS = [
  ["/", "Accueil"],
  ["/boutique", "Boutique"],
  ["/promos", "Promos"],
  ["/annonce", "Ajouter une annonce"],
  ["/panier", "Mon panier"],
];

function Header({ nombreArticles, simple }) {
  const [menuOuvert, setMenuOuvert] = useState(false);

  return (
    <header className="header">
      <button className="hamburger" onClick={() => setMenuOuvert(!menuOuvert)} aria-label="Menu">
        <span /><span /><span />
      </button>

      {!simple && (
        <>
          <Link to="/" className="logo-lien"><Logo /></Link>
          <div className="header-droite">
            <Link to="/annonce" className="btn btn-annonce">Ajouter une annonce</Link>
            <Link to="/panier" className="panier-lien" aria-label={`Panier : ${nombreArticles} article(s)`}>
              <svg viewBox="0 0 40 40">
                <path d="M3 6h6l3 6h24l-5 14H14L9 6" fill="#2563eb" />
                <path d="M14 26l-2 4h20" fill="none" stroke="#2563eb" strokeWidth="3" />
                <circle cx="14" cy="36" r="3" fill="#0a1744" />
                <circle cx="30" cy="36" r="3" fill="#0a1744" />
              </svg>
              {nombreArticles > 0 && <span className="badge">{nombreArticles}</span>}
            </Link>
          </div>
        </>
      )}

      {menuOuvert && (
        <nav className="menu">
          {LIENS.map(([chemin, texte]) => (
            <Link key={chemin} to={chemin} onClick={() => setMenuOuvert(false)}>{texte}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Header;
