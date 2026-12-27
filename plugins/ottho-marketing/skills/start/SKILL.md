---
name: start
description: "Lance ou reprend la machine marketing complète, étape par étape : positionnement, panel, voix, calendrier, blog, Buffer, diffusion, email, routine, bilan. Pose les choix de départ (outil d'image, email, statistiques) et retient où l'élève s'est arrêté. Déclencheurs : lance ma machine marketing, on continue mon marketing, par où je commence, /ottho-marketing:start, $ottho-marketing:start."
---

# Ma machine marketing : démarrer ou reprendre

Lire d'abord `${CLAUDE_SKILL_DIR}/../../references/regles.md` (règles communes) et `${CLAUDE_SKILL_DIR}/../../references/etat.md` (fichier d'état). Ces règles passent avant tout.

Objectif : amener l'élève, en une ou plusieurs sessions, jusqu'à une machine marketing qui tourne quatre semaines presque sans lui, sans jamais rien publier à sa place.

## 1. Lire l'état

Chercher `.marketing/etat.json` dans le dossier du projet ouvert.

- **Il existe** : afficher le parcours avec l'état de chaque étape, puis proposer la première étape `a_faire` ou `en_cours`. « On reprend à <étape> ? »
- **Il n'existe pas** : vérifier qu'on est bien dans le dossier où l'élève veut garder son marketing (proposer d'en créer un, par exemple `mon-marketing`). Puis passer à l'étape 2.

## 2. Premier lancement : quatre questions, une à la fois

1. **Ton activité en une ligne.** « Tu vends quoi, à qui ? » (La phrase de positionnement viendra après, ici une ligne suffit.)
2. **Tes images de posts.** Poser la question de `${CLAUDE_SKILL_DIR}/../../references/images.md`, réponse recommandée : l'image de l'article.
3. **Tes emails.** « Tu as un compte Brevo, ou tu veux le texte prêt à coller dans ton outil ? » Recommandé : Brevo (gratuit, se branche à ton IA, tout reste en brouillon).
4. **Tes statistiques.** « Pour le bilan de tes posts : Treg (statistiques par post, veille de tes concurrents, compte à créer sur https://treg.to/?ref=jeanfrancois-tcznw) ou les chiffres de Buffer seuls ? » Recommandé : Treg.

Créer `.marketing/` et écrire `.marketing/etat.json` avec les réponses, toutes les étapes à `a_faire`. Noter le runtime utilisé (`claude` ou `codex`).

## 3. Le parcours, dans l'ordre

| # | Étape | Skill | Ce que l'élève obtient | Durée |
|---|---|---|---|---|
| 1 | Positionnement | `positionnement` | sa phrase « Je suis X pour Y qui veulent Z, sans W » | 20 min |
| 2 | Panel | `panel` | ses 3 clients types dans un skill qui le relit | 15 min |
| 3 | Voix | `voix` | son skill `ma-voix`, avec exemples validés et refusés | 15 min |
| 4 | Calendrier | `calendrier` | 4 semaines de contenu, 3 canaux au plus | 20 min |
| 5 | Blog | `blog` | `blog.json`, l'IA sait lire et écrire ses articles | 10 min |
| 6 | Buffer | `buffer` | ses réseaux branchés, `buffer.json` | 10 min |
| 7 | Diffusion | `diffuser` | un article décliné en posts, en brouillon | 15 min |
| 8 | Email | `email` | une newsletter ou une séquence en brouillon | 15 min |
| 9 | Articles programmés | `programmer` | (facultatif) un article par semaine en brouillon | 15 min |
| 10 | Routine | `routine` | la diffusion de chaque semaine en brouillon | 15 min |
| 11 | Bilan | `bilan` | ce qui marche, ce qu'on change, après 2 semaines | 10 min |

Pour lancer une étape : lire `${CLAUDE_SKILL_DIR}/../<skill>/SKILL.md` et le suivre. À la fin de chaque étape, mettre à jour `.marketing/etat.json` (`fait` ou `saute`), puis proposer la suivante :

> « Étape <n> terminée. On enchaîne avec <suivante> (<durée>), ou on s'arrête là ? Tu pourras reprendre plus tard avec /ottho-marketing:start (Claude) ou $ottho-marketing:start (Codex). »

Ne jamais enchaîner deux étapes sans l'accord de l'élève. Une étape peut être sautée si l'élève l'a déjà faite autrement : la marquer `saute`.

## 4. Raccourcis

- « Où j'en suis ? » : afficher le tableau du parcours avec l'état de chaque étape et les outils choisis.
- « Change mon outil d'image / d'email / de statistiques » : reposer la question concernée, mettre à jour `etat.json`.
- Une étape lancée directement (par exemple `/ottho-marketing:diffuser`) fonctionne sans `start` : elle pose les questions dont elle a besoin.

## 5. Le projet final du module

Quand les étapes 1 à 4, 6, 7 et 10 sont faites, proposer de rassembler le rendu du projet final « Ta machine marketing » dans une page `rendu-projet-final.md` :

1. la phrase de positionnement et le verdict du panel dessus ;
2. les trois personas avec leurs pondérations ;
3. le plan sur quatre semaines (tableau) ;
4. le contenu des deux skills personnels (panel et voix) ;
5. le prompt de la routine, avec son jour et son heure ;
6. les posts rédigés, avec leur angle ;
7. un emplacement pour la capture de la file Buffer (l'élève l'ajoute lui-même).

Rappeler que le rendu attendu par la formation est une URL publique (Notion, Google Doc, page de site) qui s'ouvre sans connexion.
