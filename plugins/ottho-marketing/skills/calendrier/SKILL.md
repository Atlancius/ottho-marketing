---
name: calendrier
description: "Construit le calendrier de contenu sur 4 semaines : 3 canaux au plus, un thème par semaine, répartition 70 % faire connaître, 20 % faire réfléchir, 10 % faire acheter, dates clés, tableau jour, canal, thème, titre, persona, appel à l'action. Déclencheurs : mon calendrier éditorial, planifier mes posts du mois, plan de contenu, /ottho-marketing:calendrier, $ottho-marketing:calendrier."
---

# Le calendrier sur quatre semaines

Lire d'abord `${CLAUDE_SKILL_DIR}/../../references/regles.md`.

Sans calendrier, on poste sur un coup de tête et on tourne trois fois autour du même sujet. Avec, les thèmes progressent, les séries s'installent, et les dates clés se préparent à temps.

## 1. Le contexte (relire avant de demander)

Lire `positionnement.md`, le panel (`skills_perso.panel`) et `.marketing/etat.json`. Ne demander que ce qui manque, une question à la fois :

1. **Les canaux** : « Où sont tes clients ? Trois canaux au maximum. » Aider par les personas : si la clientèle est sur LinkedIn et par email, TikTok ne sert à rien.
2. **La fréquence tenable** : « Combien de publications par semaine tu peux relire sans t'épuiser ? » Minimum conseillé : une par semaine sur deux canaux.
3. **L'objectif du mois** : faire connaître, installer l'autorité, lancer une offre ?
4. **Le jour où tu publies ton article** (s'il y a un blog) : les posts de la semaine en découlent.
5. **Les dates clés à venir** : rentrée, fêtes, salon, lancement. Vérifier toute date officielle avant de l'écrire ; sinon la marquer « à confirmer ».

Si l'élève utilise Treg : proposer en option de regarder les sujets qui montent dans son secteur (tendances de recherche, derniers posts de deux concurrents) pour nourrir les thèmes. Annoncer le coût avant l'appel.

## 2. La répartition

Sur le mois : au moins **70 % faire connaître** (donner sans vendre), **20 % faire réfléchir** (prouver : cas client, avant et après), **10 % faire acheter** (l'offre, franchement). Un calendrier 100 % offre fait fuir.

## 3. Le plan

Un thème par semaine, qui progresse d'une semaine à l'autre (exemple pour un coach en productivité : les distractions, les systèmes, la délégation, le repos). Créer des séries qu'on attend plutôt que de la variété.

Tableau :

| Semaine | Jour | Canal | Thème | Titre ou accroche | Type | Persona | Appel à l'action |
|---|---|---|---|---|---|---|---|
| 1 | Lun | Email | Distractions | « Les 3 sources de distraction que tu ignores » | Faire connaître | <prénom> | Répondre au sondage |

Chaque ligne a **un seul** appel à l'action. Laisser des cases `[ton exemple réel]` là où il faut un vécu ou un témoignage : l'IA ne les invente pas.

## 4. Les quatre pièges à vérifier

1. Trop de variété : les gens ne savent plus ce qu'ils viennent chercher.
2. Pas assez de fréquence : un post par mois ne construit rien.
3. Aucun appel à l'action : demander un commentaire, un clic, une réponse.
4. Dates clés oubliées : les bloquer trois mois à l'avance.

## 5. Relecture et enregistrement

Afficher le plan, laisser l'élève déplacer, remplacer, ajouter ses exemples réels. Proposer de passer deux accroches au panel (`panel-audit`).

Écrire `calendrier.md` à la racine du projet (titre, période, canaux, fréquences, répartition, tableau). Si l'élève tient son calendrier ailleurs (Google Sheets, Notion), lui donner le tableau prêt à coller.

Passer `etapes.calendrier` à `fait`. Suite proposée : `blog` puis `buffer`.
