# Journal

Append-only.

## 2026-12-16 : audit et version 2.0.0

- Demande de Jeff : vérifier le plugin marketing de la formation Mastery sur la plateforme, auditer, proposer, challenger avec `meta-grill-me`, puis livrer un plugin entièrement déployable.
- Audit : le plugin 1.1.0 existait (`ottho-nocode/ottho-marketing`), enseigné par le module « Claude + Marketing », absent de la marketplace. Bugs E001 à E004.
- Décisions de Jeff (grill) : version 2.0.0 du même plugin ; 13 skills (correctifs, `start`, `positionnement`, `voix`, `calendrier`, `email`, `routine`, `bilan`) ; image au choix de l'élève, image de l'article par défaut ; Brevo ou texte à coller ; Treg (lien d'affiliation de Jeff, sans mention) pour images, veille et statistiques, Buffer gardé pour les brouillons ; test réel sur ses comptes ; Claude Code et Codex testés ; nouveau dépôt `Atlancius/ottho-marketing` ; fiche marketplace Mastery et leçons du module mises à jour.
- Écrit : manifestes Claude et Codex, 6 références partagées, 13 skills, README, LICENSE, recette `tests/check.mjs`, cette documentation.
- Preuves : recette 275/275, `claude plugin validate` vert ×2, installation locale Codex et Claude (13 skills).

## 2026-12-16 : publication et test réel

- Dépôt public `Atlancius/ottho-marketing` créé (identité Git noreply), 4 commits poussés.
- Installation depuis GitHub prouvée sur Codex et Claude Code (configurations temporaires) ; skills invoqués sans interface dans les deux runtimes (essais 8 et 9).
- Test réel sur les comptes de Jeff : Brevo, campagne 35 en brouillon sans destinataire ; Treg, image générée (0,003 $) et posts publics lus (0,0009 $) ; Buffer bloqué par le droit `assets` (reconnexion `/mcp` par Jeff requise, E006).
- Leçons intégrées au plugin : E006 à E009. Conflit de nom avec le plugin « marketing » d'Anthropic documenté, décision de renommage en attente (E009).
- Couverture générée par Codex `image_gen`, rangée dans `D:\Marketing\Projets\Ottho-Marketing-Plugin-2026-12-16`, versionnée dans `assets/cover.png`.
- Plateforme : fiche `plugin-ottho-marketing` créée en brouillon (étagère Mastery, Claude et Codex) ; leçons « Récupérer le plugin », « Le pipeline », « Automatiser la diffusion », « Ton ton dans un skill » corrigées sur place. Exercices simulateur non modifiables par le MCP (ancienne adresse dans leur scénario).
- Galaxy : modules Buffer de `community-manager` corrigés, fiche de la formation Mastery mise à jour, livraison `59ea1d52`.
- Reste : reconnexion Buffer puis test des brouillons, publication de la fiche, suppression de la campagne Brevo 35, scénario des exercices, décision sur le nom du plugin.
