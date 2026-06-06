# EDT Generator

EDT Generator est une petite application web pour créer, visualiser et exporter un emploi du temps professionnel au format image.

## Fonctionnalités

- Ajouter les informations de l’emploi du temps (titre, semaine, logo)
- Ajouter les journées et plages horaires
- Prévisualiser le rendu en temps réel
- Exporter l’aperçu au format PNG
- Pages de contact et d’erreur 404

## Structure du projet

- `index.html` : page principale du générateur
- `src/pages/contact.html` : page de contact
- `src/pages/not-found.html` : page 404
- `src/js/main.js` : logique du générateur et interactions
- `src/css/style.css` : styles personnalisés
- `src/css/input.css` : source Tailwind
- `src/css/output.css` : CSS compilé

## Prérequis

- Node.js
- npm

## Installation

```bash
npm install
```

## Compilation du CSS

```bash
npm run build:css
```

## Lancer le projet localement

Vous pouvez utiliser un serveur local simple, par exemple :

```bash
python3 -m http.server 3000
```

Puis ouvrez :

```text
http://127.0.0.1:3000/
```

## Dépendances principales

- `html-to-image`
- `html2canvas`
- `tailwindcss`

## Déploiement GitHub Pages

Un workflow GitHub Actions est déjà prévu dans [.github/workflows/deploy.yml](.github/workflows/deploy.yml) pour déployer automatiquement le site à chaque push sur la branche `main`.

Étapes à faire sur GitHub :

1. Ouvre les paramètres du dépôt.
2. Va dans la section Pages.
3. Choisis "Deploy from a branch".
4. Sélectionne `main` comme branche et `/ (root)` comme dossier.
5. Valide.

Le workflow se chargera ensuite de construire et déployer le site automatiquement.

## Notes

Le projet est conçu pour être simple, rapide à utiliser et adapté à une présentation ou à un export d’emploi du temps professionnel.
