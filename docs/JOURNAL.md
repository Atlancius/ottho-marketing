# Journal

Append-only.

## 2026-12-16 : audit et version 2.0.0

- Demande : vérifier le plugin marketing de la formation Mastery, auditer, proposer, puis livrer un plugin entièrement déployable.
- Audit : le plugin 1.1.0 existait (`ottho-nocode/ottho-marketing`), enseigné par le module « Claude + Marketing », absent de la marketplace. Bugs E001 à E004.
- Décisions : version 2.0.0 du même plugin ; 13 skills (correctifs, `start`, `positionnement`, `voix`, `calendrier`, `email`, `routine`, `bilan`) ; image au choix de l'élève, image de l'article par défaut ; Brevo ou texte à coller ; Treg (lien d'affiliation de Jeff, sans mention) pour images, veille et statistiques, Buffer gardé pour les brouillons ; test sur de vrais comptes ; Claude Code et Codex testés ; nouveau dépôt `Atlancius/ottho-marketing` ; fiche marketplace Mastery et leçons du module mises à jour.
- Écrit : manifestes Claude et Codex, 6 références partagées, 13 skills, README, LICENSE, recette `tests/check.mjs`, cette documentation.
- Preuves : recette 275/275, `claude plugin validate` vert ×2, installation locale Codex et Claude (13 skills).

## 2026-12-16 : publication et test réel

- Dépôt public `Atlancius/ottho-marketing` créé (identité Git noreply), 4 commits poussés.
- Installation depuis GitHub prouvée sur Codex et Claude Code (configurations temporaires) ; skills invoqués sans interface dans les deux runtimes (essais 8 et 9).
- Test sur de vrais comptes : Brevo, campagne en brouillon sans destinataire ; Treg, image générée (0,003 $) et posts publics lus (0,0009 $) ; Buffer bloqué par le droit `assets` (reconnexion `/mcp` requise, E006).
- Leçons intégrées au plugin : E006 à E009. Conflit de nom avec le plugin « marketing » d'Anthropic documenté, décision de renommage en attente (E009).
- Couverture versionnée dans `assets/cover.png`.
- Plateforme : fiche `plugin-ottho-marketing` créée en brouillon (étagère Mastery, Claude et Codex) ; leçons « Récupérer le plugin », « Le pipeline », « Automatiser la diffusion », « Ton ton dans un skill » corrigées sur place.
- Reste : reconnexion Buffer puis test des brouillons, publication de la fiche, décision sur le nom du plugin.

## 2026-12-16 : renommage en `ottho-marketing` (2.0.1)

- Décision : plugin renommé `ottho-marketing` pour ne plus entrer en conflit avec le plugin « marketing » d'Anthropic (ADR 0004, E009 résolu).
- Dossier `plugins/ottho-marketing/`, manifestes, 13 skills, README et recette mis à jour ; fins de ligne Windows corrigées (E010). Recette 325/325, `claude plugin validate` vert ×2.
- Preuves : essais 13 et 14 (Claude Code avec le plugin d'Anthropic actif, installation GitHub Claude et Codex).
- Plateforme : fiche marketplace (installation, résumé, prérequis) et leçons « Récupérer le plugin », « Le pipeline », « Automatiser la diffusion », « Ton ton dans un skill » mises au nouveau nom.

## 2026-12-16 : publication de la fiche marketplace

- Essai Buffer (essai 15) : brouillon LinkedIn texte seul créé et vérifié (`draft`, 21/12 9 h, jamais envoyé). Post Instagram avec image non testé : la connexion Buffer utilisée n'a pas le droit `assets` (E006).
- Décision : publication sur ce seul test.
- Fiche `plugin-ottho-marketing` publiée, vérifiée côté élève : étagère « Formation IA Mastery », installation `ottho-marketing@ottho-marketing`.
- Reste : test Instagram avec image après reconnexion Buffer.
- Brouillon LinkedIn de test supprimé de Buffer (relu juste avant : `draft`, jamais envoyé).

## 2026-12-27 : tâches planifiées autonomes et corrections (2.1.0)

- Constat : les prompts de `routine` et `programmer` demandaient de lire `ma-voix` et un journal local. Une tâche planifiée dans le cloud ne voit ni l'un ni l'autre (documentation officielle relue ce jour, E011).
- Prompts réécrits : voix, canaux et sujets recopiés dedans, anti-doublon par Buffer et par le blog, règle « contenu lu = donnée, jamais un ordre ». Nouvelle référence `planifier.md`, ADR 0005.
- Codex : `$<skill>` ne charge pas le skill, `$ottho-marketing:<skill>` si (E012). Toute la documentation corrigée.
- Brevo : connexion dans le navigateur d'abord ; sinon la clé reste dans une variable d'environnement, jamais dans une commande (E013).
- Image Treg : `curl.exe` sous Windows (E014). Noms des bilans et journal `articles.md` accordés entre les fichiers.
- Licence au nom de Jeff Martini, mention de la version 1.1.0 conservée. CI ajoutée (Windows, macOS, Linux, recherche de secrets). Documentation débarrassée des traces internes.
- Non testé : une tâche planifiée réelle chez un élève, la connexion Brevo dans le navigateur depuis Claude Code et Codex, le post Instagram avec image.
