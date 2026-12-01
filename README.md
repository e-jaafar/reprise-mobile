# Reprise Mobile

Vitrine de démonstration en français pour un atelier de réparation et de vente de téléphones d’occasion. Le site est statique et les fiches sont générées dans le navigateur.

## Aperçu local

```sh
python3 -m http.server 8765 --directory docs
```

Ouvrir http://localhost:8765.

## Hébergement

GitHub Pages publie le dossier `docs` de la branche `main`. Pour Cloudflare Workers, se connecter à Wrangler, puis exécuter `wrangler deploy` depuis la racine du dépôt.

## Contenu

Le contenu de la vitrine se trouve dans `docs/index.html`. Le parcours actuel génère une fiche à copier ou télécharger. Pour une boutique réelle, renseigner l’identité et les coordonnées de l’atelier, le catalogue et les conditions commerciales.

Les deux photos d’illustration ont été générées avec ImageGen. Les polices Barlow et Barlow Condensed sont distribuées sous licence SIL Open Font License, incluse dans `docs/assets/OFL-Barlow.txt`.

## Maquettes

[Atelier ouvert](.impeccable/mocks/atelier-ouvert.webp) sert de référence à la version publiée. [Planche technique](.impeccable/mocks/planche-technique.webp) et [Comptoir](.impeccable/mocks/comptoir.webp) sont les deux autres directions illustrées.
