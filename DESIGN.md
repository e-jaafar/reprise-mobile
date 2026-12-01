---
name: Reprise Mobile
description: Identité visuelle d’une vitrine de réparation et de vente de téléphones.
colors:
  blue: "#111184"
  blue-hover: "#2828a6"
  ink: "#191638"
  paper: "#ffffff"
  lavender: "#eae8fa"
  soft: "#d7d4ff"
  muted: "#514d6c"
  rule: "#c9c5e0"
  field-border: "#827caa"
typography:
  display:
    fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif'
    fontSize: "clamp(3.55rem, 6.35vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.025em"
  headline:
    fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif'
    fontSize: "clamp(3rem, 5.2vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.025em"
  title:
    fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif'
    fontSize: "clamp(1.5rem, 2.4vw, 2.05rem)"
    fontWeight: 700
    lineHeight: 1.04
  body:
    fontFamily: "Barlow, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  control: "3px"
spacing:
  gutter: "clamp(20px, 3.5vw, 64px)"
  section: "clamp(60px, 8vw, 114px)"
  field-gap: "18px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.blue-hover}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-outline-hover:
    backgroundColor: "{colors.lavender}"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.blue}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-light-hover:
    backgroundColor: "{colors.soft}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "9px 10px"
  navigation:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  service-navigation:
    backgroundColor: "{colors.lavender}"
    textColor: "{colors.blue}"
    padding: "8px"
  repair-row:
    textColor: "{colors.blue}"
    padding: "11px 8px"
  workshop-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "clamp(19px, 4vw, 42px)"
  faq-row:
    textColor: "{colors.blue}"
    padding: "10px 0"
---

# Design System: Reprise Mobile

## Overview

**Creative North Star: "Atelier ouvert"**

La vitrine emprunte sa structure au bon d’atelier. Les grands titres condensés donnent les repères, puis les filets guident la lecture des symptômes, des gammes et de la fiche. Les gros plans montrent les appareils et les gestes de réparation.

Les aplats bleu profond, blanc et lavande marquent les changements de section. Les lignes restent serrées à l’intérieur des listes et les sections sont largement espacées.

**Key Characteristics**

- Titres condensés et texte courant aéré.
- Aplats bleu profond, blanc et lavande.
- Filets fins, rangées cliquables et fiche d’atelier blanche.

## Colors

Le bleu profond et le blanc forment le contraste principal. Les nuances lavande soutiennent les surfaces claires et les états de survol.

### Primary

- **Bleu atelier** pour les grands aplats, les titres sur fond clair et les actions principales.
- **Bleu de survol** pour le bouton principal sur fond blanc.

### Neutral

- **Papier blanc** pour les surfaces de lecture et la fiche, et pour les titres sur fond bleu.
- **Encre** pour les textes et les libellés de champs. **Encre douce** pour les descriptions et les exemples saisis.
- **Lavande claire** pour les bandes de services, de téléphones et de pied de page. **Lavande vive** pour le texte secondaire sur bleu et certains survols.
- **Filet lavande** pour les séparateurs. **Contour de champ** pour tracer les champs sur le papier blanc.

**The Bleu et papier Rule.** Poser les titres blancs et le texte d’accompagnement lavande sur les grandes surfaces bleues.

## Typography

Barlow Condensed donne du relief aux titres, aux noms de symptômes et à la légende de la fiche. Barlow est utilisé dans les descriptions, les liens, les boutons et les champs. Les deux familles sont servies localement.

- **Display** en Barlow Condensed (700), avec interligne serré (0,96) et corps fluide. Sur mobile, le titre principal utilise `clamp(3.15rem, 10.6vw, 5rem)`.
- **Headline et title** en Barlow Condensed (700) pour les titres de section et les noms de symptômes.
- **Body et label** en Barlow (400 ou 600) avec un corps de 1 rem et un interligne de 1,5. Les paragraphes d’introduction passent à 1,13 rem et restent étroits.

**The Titres condensés Rule.** Réserver la graisse 700 condensée aux titres et aux courts repères de lecture. Composer les explications en Barlow courant.

## Layout

Centrer la grille sur un conteneur de 1 440 px maximum, avec des marges latérales fluides. Les grandes sections utilisent deux colonnes lorsque le contenu s’y prête et un espacement vertical fluide entre 60 et 114 px.

Sous 980 px, le retour à la ligne du titre principal devient libre. À 760 px et moins, les sections s’empilent, la navigation principale passe sur sa propre ligne et la réglette de services passe de quatre cellules à une grille de deux par deux. Les descriptions des réparations passent sous leurs titres. À 420 px et moins, les champs jumelés et le pied de page s’empilent.

## Elevation & Depth

Le contraste entre les aplats donne le relief. La fiche blanche se découpe sur le fond bleu, les filets règlent la densité des listes et la profondeur des photographies vient de la prise de vue.

**The Aplats Rule.** Séparer les surfaces avec le contraste et les listes avec des filets d’un pixel.

## Shapes

Garder les photographies et la fiche rectangulaires. Adoucir légèrement les champs et les boutons (3 px). Cadrer les photos au ras du rectangle et placer leur légende d’illustration dans un petit aplat au coin inférieur gauche.

## Components

- **Boutons.** Action bleue pleine sur papier, contour bleu pour les actions secondaires et bouton blanc sur aplat bleu. Hauteur minimale de 48 px, sauf pour l’action compacte de l’en-tête mobile. Le survol change le fond. Le focus dessine un contour décalé de 4 px, de couleur adaptée au fond.
- **Navigation.** L’en-tête associe la marque, des liens soulignés au survol et une action à contour. Les accès rapides aux services restent dans une réglette lavande aux cellules séparées par un filet.
- **Rangées.** Une rangée de réparation associe un titre condensé, une courte description et une flèche. Les gammes de téléphones reprennent le filet et la flèche. Toute la rangée agit comme lien et préremplit la fiche.
- **Fiche d’atelier.** Légende condensée au-dessus d’un filet, libellés visibles, champs blancs à bord lavande et bouton principal. Le résultat apparaît par un fondu et un léger déplacement (240 ms), désactivés lorsque la préférence de réduction des animations est active.
- **FAQ.** Accordéons natifs séparés par un filet. Le chevron à droite s’inverse à l’ouverture pour signaler l’état.

## Do's and Don'ts

- **Do** Aligner titres, images et séparateurs sur les mêmes marges de page.
- **Do** Identifier les photographies d’illustration dans leur légende.
- **Don't** Ajouter des ombres aux aplats ou aux rangées.
- **Don't** Arrondir les cadres des photographies ou de la fiche d’atelier.
