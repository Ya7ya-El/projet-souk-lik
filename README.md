# Soukik : marketplace React

Application React (Create React App) : boutique, fiche produit, panier, commande et dépôt d'annonce.

## Installation
```bash
npm install react-router-dom
npm start
```
Remplacer le dossier `src/` et `public/data/` du projet. Les photos des produits restent dans `public/images/`.

## Structure
```
public/data/produits.json   Les produits (chargés avec fetch)
src/
├── index.js                BrowserRouter + StrictMode
├── App.js                  Données, actions du panier, routes
├── constants.js            Catégories, régions, code promo...
├── hooks/                  Hooks personnalisés
│   ├── useFetch.js         Charge des données JSON (data, loading, error)
│   └── useLocalStorage.js  State sauvegardé dans le navigateur
├── utils/format.js         formaterPrix
├── components/             Layout, Header, NavBar, Galerie, CarteProduit, Filtres, Commentaires, ChampFormulaire
└── pages/                  Accueil, Boutique, DetailProduit, Panier, Commande, Annonce, Promos, NotFound
```

## Notions du cours utilisées
| Cours | Notion | Où |
|---|---|---|
| 2 | Props, composition, `children`, import/export | partout |
| 3 | Événements `onClick`, `onChange`, `onSubmit` | pages et composants |
| 4 | `useState`, `useEffect` (+ nettoyage), hooks personnalisés | `hooks/`, `Layout`, `Galerie` |
| 5 | `BrowserRouter`, `Routes`/`Route`, `Link`, `useNavigate`, `path="*"` | `index.js`, `App.js` |
| 6 | Formulaires contrôlés, objet d'état unique, `validateForm`, `errors` | `Commande`, `Annonce` |
| 6 | `fetch`, `loading`/`error` | `hooks/useFetch.js` |

## À savoir
- Le code promo est `ZXc12y` (à saisir dans la page commande).
- Le panier et les commentaires sont sauvegardés dans le `localStorage`. Les annonces publiées restent en mémoire : elles disparaissent au rechargement de la page.
