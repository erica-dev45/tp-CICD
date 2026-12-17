
## Exe1
-manipulation: node --test
-Attendu: deux tests reussi et zero echec. 
-Observe : 2 passed, 0  failed apres correction. Avant Correction : 1 passed 1 failed 
- Explication : Le premier test compare le titre exact. le deuxieme cherche le texte d'atelier dans le contenu genere . on Attende 'Campus' !='campus'
preuve: bulletin.test.mjs

## Erreur exercise 2

-Maniipulation: npm run build puis cat dist/bulletin.txt

-Attendu: fichier dist/bulletin.txt
-Observe:
    Bulletin du Campus
    Atelier Git - 14 h
-Explication : le script build.mjs cree le dossier dist/ puis ecrit le resultat de fontionne bulletin() dans/bulletin.txt
-Preuve : dist/bulletin.txt

## Exercise 3

- Manipulation :  rm dist/bulletin.txt, remplacer bulletin du campus par bulletin du CLUB dans bulletin.mjs, puis npm run verifier, puis ls -a dist
- Attendu : rouge par le tests genere , deux tests reussis et bulletin.txt generer apres  echec
- Observe : tests  echec , le dossier dist existe mais le dossier bulletin.txt absent, mais reviens apres la correction dans bulletin.mjs
- Explication : l'erreur dans bulletin.mjs interompt la generation , le buid ne lance pas en ce moment , Une fois le titre corriger le code s'execute


## Exercise 4
[Developer]
    |
    |1. (modifies bulletin.mjs locally)
    |h 
[LOCAL TEST]
    |
    |2. npm test --> node --test
[LOCAL BUILD]
    |
    |3. npm run build --> dist/bulletin.txt