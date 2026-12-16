---
name: routine
description: "Automatise la diffusion de chaque semaine : une routine planifiée (Claude /schedule ou automatisation Codex) prend le dernier article pas encore diffusé, écrit les posts avec ma-voix, prépare les images et les dépose en BROUILLONS Buffer, avec un journal anti-doublon. Déclencheurs : automatiser ma diffusion, routine hebdo, chaque semaine sans moi, /ottho-marketing:routine, $routine."
---

# La diffusion de chaque semaine, en brouillon

Lire d'abord `${CLAUDE_SKILL_DIR}/../../references/regles.md` et `${CLAUDE_SKILL_DIR}/../../references/buffer-posts.md`.

Le skill `diffuser` fait valider chaque texte : parfait devant l'écran, bloquant en routine, car personne n'est là pour répondre. La routine utilise donc un **prompt sans questions**, et la validation de l'élève se fait dans Buffer, sur les brouillons.

## Garde-fous

- Le mot **BROUILLON** figure en toutes lettres dans le prompt. Jamais de publication immédiate, jamais de mise en file.
- Prompt autonome : l'agent démarre sans contexte.
- Journal `.marketing/diffusion.md` obligatoire : il empêche de diffuser deux fois le même article.
- Connecteurs minimum : blog, Buffer, et l'outil d'image s'il en faut un. Retirer les autres de la routine.
- Coût : si l'outil d'image est payant (Treg ou autre), annoncer le coût par semaine et le faire accepter avant de créer la routine.

## 1. Prérequis

`buffer.json` et `blog.json` présents, `diffuser` réussi au moins une fois (sinon le proposer d'abord : on n'automatise pas ce qu'on n'a jamais vu marcher). Lire `.marketing/etat.json` pour l'outil d'image et `skills_perso.voix`.

Si l'outil d'image est `chatgpt` (fichiers donnés à la main) : la routine ne peut pas le faire seule. Proposer pour la routine l'image de l'article ou Treg, ou une routine sans image sur LinkedIn, X, Threads et Facebook.

## 2. Le jour et l'heure

> « Tu publies ton article quel jour ? » La routine tourne le lendemain, tôt (par exemple article le lundi, routine le mardi à 8 h). Confirmer jour, heure et fuseau.

## 3. Le prompt de la routine

Adapter avec les vraies valeurs de l'élève :

```
Tu tournes en tâche planifiée. Ne pose aucune question.
Si une information manque ou si une étape échoue, arrête-toi
et note-le dans .marketing/diffusion.md.

OBJECTIF
Décliner en posts le dernier article publié sur <blog, adresse>,
en BROUILLONS Buffer.

ÉTAPES
1. Lis .marketing/diffusion.md : les articles déjà diffusés.
2. Prends le dernier article publié qui n'y figure pas.
   S'il n'y en a aucun, arrête-toi et note-le.
3. Lis le skill ma-voix et respecte-le.
4. Écris <N> posts, un angle chacun : le problème, le contre-pied,
   l'histoire, la liste, la coulisse. Chacun finit par un seul appel
   à l'action et l'adresse de l'article. Aucun tiret cadratin.
   N'invente aucun chiffre, aucun témoignage.
5. Images : <image à la une de l'article | génération avec <outil>,
   une par post, au format du réseau>. Envoie chaque image à Buffer
   avec l'outil d'envoi de média, attends qu'elle soit prête, puis
   rattache-la par son identifiant avec un texte alternatif.
6. Organisation Buffer <nom> (<organisationId>). Canaux :
   <liste channelId, réseau>. Crée chaque post EN BROUILLON :
   saveToDraft true, mode customScheduled, schedulingType automatic,
   dueAt sur les <N> prochains jours ouvrés à 9 h (<fuseau>).
   Facebook : metadata.facebook.type "post".
   Instagram : image obligatoire, metadata.instagram.type "post"
   et shouldShareToFeed true.
   Jamais de publication immédiate, jamais de mise en file.
7. Vérifie dans chaque réponse que le post est en brouillon.
8. Ajoute une ligne dans .marketing/diffusion.md : date, titre,
   adresse, posts créés (réseau, date, identifiant) ou erreur.
```

Afficher le prompt et vérifier avec l'élève : la source est-elle bien « le dernier article pas encore diffusé » ? Le mot BROUILLON y est-il ? La voix est-elle citée ? Le journal est-il mis à jour ?

## 4. Créer la routine

- Créer `.marketing/diffusion.md` s'il n'existe pas (avec les articles déjà diffusés à la main, pour éviter les doublons).
- **Claude Code** : `/schedule`, avec le prompt, le jour, l'heure, le dépôt ou dossier du projet et seulement les connecteurs utiles. La routine cloud demande une connexion claude.ai avec abonnement.
- **Codex** : une automatisation planifiée de l'application Codex, sur le dossier du projet, avec le même prompt.

## 5. Le test à blanc (obligatoire)

Lancer la routine une fois tout de suite (« Run now » ou équivalent). Ouvrir le résultat de l'exécution, pas seulement son statut : les posts sont-ils **en brouillon** dans Buffer, aux bonnes dates, avec leur image ? Le journal a-t-il sa ligne ? Un post parti en ligne : arrêter la routine, corriger le prompt, retester.

## 6. Ce qui reste à l'élève

> « Chaque <jour>, ouvre Buffer. Les brouillons t'attendent. Relis-les, passe-en un ou deux au panel si tu doutes, puis approuve ceux qui tiennent. C'est ton approbation qui les met en file, pas la routine. Surveille la file : l'offre gratuite a une limite par réseau. »

Passer `etapes.routine` à `fait`. Suite proposée : `bilan` dans deux semaines.
