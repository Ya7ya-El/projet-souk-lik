import { useState } from "react";
import { Link } from "react-router-dom";

function Galerie({ images, alt, lien }) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  const changerPhoto = (pas) => setIndex((index + pas + total) % total);

  const photo = <img src={images[index]} alt={alt} />;

  return (
    <div className="galerie zoomable">
      {lien ? <Link to={lien}>{photo}</Link> : photo}
      {total > 1 && (
        <>
          <button type="button" className="fleche gauche" onClick={() => changerPhoto(-1)} aria-label="Photo précédente">‹</button>
          <button type="button" className="fleche droite" onClick={() => changerPhoto(1)} aria-label="Photo suivante">›</button>
          <span className="compteur">{index + 1} / {total}</span>
        </>
      )}
    </div>
  );
}

export default Galerie;
