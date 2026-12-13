import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="panneau confirmation">
      <h1>404 : page introuvable</h1>
      <Link to="/" className="btn vert">Retour à l'accueil</Link>
    </section>
  );
}

export default NotFound;
