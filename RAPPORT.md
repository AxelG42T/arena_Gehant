## Composant natif : <score-board>

### Description

Le composant <score-board> permet d'afficher le score actuel d'une partie. Il s'agit d'un Web Component natif développé en TypeScript et basé sur HTMLElement.

### Attributs

Attribut: value 
Type: number 
Valeur par défaut : 0 
Description : Définit le score affiché.
Attribut: label 
Type: string 
Valeur par défaut: Score 
Description : Définit le texte affiché avant le score.

Les modifications des attributs value et label actualisent automatiquement l'affichage.

### Propriétés

Propriété : value 
Type : number  
Description : Permet de lire ou modifier le score directement en TypeScript.

Exemple :

const scoreboard = document.querySelector('score-board');

if (scoreboard) {
  scoreboard.value = 100;
  console.log(scoreboard.value);
}

### Slots

Le composant ne possède aucun slot.

### Événements

Le composant ne déclenche aucun événement personnalisé.

### Exemple d'utilisation

En HTML :

<score-board value="150" label="Score"></score-board>

En TypeScript :

const scoreboard = document.querySelector('score-board');

if (scoreboard) {
  scoreboard.value += 10;
}

Résultat affiché : Score : 160

### Importation

Pour utiliser le composant, il faut importer son fichier TypeScript : import './components/score-board';

Le composant est ensuite disponible sous la forme de la balise HTML <score-board>.