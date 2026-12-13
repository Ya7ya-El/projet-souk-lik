import { Link } from "react-router-dom";
import { CATEGORIES } from "../constants";

function NavBar() {
  return (
    <nav className="navbar">
      <Link to="/boutique">Boutique</Link>
      {CATEGORIES.map((c) => (
        <Link key={c.slug} to={`/categorie/${c.slug}`}>{c.nom}</Link>
      ))}
    </nav>
  );
}

export default NavBar;
