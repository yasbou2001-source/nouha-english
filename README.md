# Nouha English / Nouha Français — apprendre l'anglais ou le français (A1 → A2) expliqué en darija

Le même site propose **deux cours** : anglais 🇬🇧 et français 🇫🇷. On change de langue avec le bouton
« 🇬🇧 EN ⇄ 🇫🇷 » en haut de la page (ou dans *L'i3dadat*). Chaque langue a ses propres leçons, son test de
niveau et **sa propre progression**. Lien direct vers le français : `…/nouha-english/?course=fr`.

Deux personnes utilisent le site : **Nouha** et **Chourouk**. Au premier passage, l'écran d'accueil demande
qui apprend, puis la langue. Chaque personne a sa propre progression dans chaque langue (4 progressions
séparées). On change de personne en cliquant sur son nom en haut. Liens directs :
`…/nouha-english/?p=chourouk&course=fr`, `?p=nouha&course=en`, etc. La progression publiée (`data/seed.js`)
ne concerne que Nouha en anglais.

**Site en ligne : https://yasbou2001-source.github.io/nouha-english/** (fonctionne sur n'importe quel PC avec Chrome ou Edge — à mettre en favori).
Dépôt : https://github.com/yasbou2001-source/nouha-english

Site **100 % statique** : aucun compte, aucune donnée envoyée (sauf la reconnaissance vocale de
Chrome/Edge, qui utilise le service de Google/Microsoft). La progression est enregistrée dans le navigateur
de chaque PC ; pour la transférer d'un PC à l'autre : page *Ttaqaddom* → « Sawbi noskha » (export) puis
« Rje3i noskha » (import) sur l'autre PC.

## Mettre à jour le site en ligne

- Depuis ce dossier : modifier → `python tools/build.py all` (anglais + français) → `git add -A && git commit -m "..." && git push`.
  GitHub Pages republie en 1 à 2 minutes.
  Si on modifie `js/` ou `css/`, changer aussi le numéro `?v=…` dans `index.html` (sinon les navigateurs
  peuvent mélanger ancienne et nouvelle version pendant ~10 minutes).
- Ou directement sur GitHub (éditer un `content/lessons_XX.json` dans le navigateur) : l'action
  `.github/workflows/build-content.yml` valide le contenu et régénère `data/content.js` toute seule.

## Lancer le site en local (sans internet)

- **Option simple** : double-cliquer sur `index.html` (Chrome ou Edge recommandés).
- **Option conseillée** : double-cliquer sur `Nouha English.bat` → ouvre `http://localhost:8765`
  (le navigateur mémorise alors l'autorisation du micro ; en `file://` il la redemande à chaque fois).
  Python est nécessaire pour cette option (déjà installé sur ce PC).

Le micro (expression orale) fonctionne sur **Google Chrome** et **Microsoft Edge** avec internet.
La prononciation (voix anglaise) fonctionne hors-ligne avec les voix Windows ; Edge propose des
voix « naturelles » de meilleure qualité.

## Contenu

- `content/lessons_*.json` : 24 leçons (6 par niveau : A1.1, A1.2, A2.1, A2.2). Chaque leçon =
  explications en darija + vocabulaire + dialogue + 12–16 exercices + lecture + écoute + oral (prononciation
  et jeu de rôle) + écriture.
- `content/placement.json` : test de niveau (16 questions).
- `content_fr/` : le cours de français, même structure (24 leçons + test de niveau). Les champs gardent
  leurs noms `en`, `title_en`… mais contiennent du français. Voir `content_fr/SYLLABUS.md`.
- `content/STYLE_GUIDE.md`, `SCHEMA.md`, `SYLLABUS.md` : règles d'écriture du contenu (darija en lettres
  latines, schéma JSON, programme).

### Modifier / ajouter du contenu

1. Éditer ou ajouter un fichier `content/lessons_XX.json` (respecter `content/SCHEMA.md`).
2. Vérifier : `python tools/validate.py content/lessons_XX.json`
3. Reconstruire : `python tools/build.py` → régénère `data/content.js` (le fichier chargé par le site).
   Pour le français : `python tools/validate.py content_fr/lessons_XX.json` puis `python tools/build.py fr`.
4. Recharger la page.

## Fonctionnement

- **Niveau adaptatif** : test de niveau au départ, puis le site observe les 30 dernières réponses :
  ≥ 85 % de bonnes réponses (et 2 leçons du niveau terminées) → niveau supérieur ; < 45 % → niveau inférieur.
- **Vocabulaire** : répétition espacée (boîtes 0 → 5, revues après 1, 3, 7, 14, 30 jours).
- **Oral** : la reconnaissance vocale compare ce que Nouha dit à la phrase cible, mot par mot (vert / rouge).
- **Écriture** : vérifications automatiques (longueur, majuscules, ponctuation, erreurs fréquentes A1/A2),
  puis comparaison avec un texte modèle ; textes sauvegardés dans un journal.
- **Progression** : enregistrée dans le navigateur (localStorage). Page « Ttaqaddom » → export/import JSON
  pour sauvegarder ou changer de PC.

## Fichiers

```
index.html            page unique (application)
css/style.css         styles
js/*.js               application (course, util, store, speech, exercises, views, app)
data/content.js       contenu anglais compilé (généré par tools/build.py)
data/content_fr.js    contenu français compilé (tools/build.py fr)
content/*.json        sources du contenu anglais
content_fr/*.json     sources du contenu français
tools/validate.py     validateur de contenu
tools/build.py        génération de data/content.js
Nouha English.bat     lanceur (serveur local + navigateur)
```
