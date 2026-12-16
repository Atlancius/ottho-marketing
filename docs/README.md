# Ottho Marketing : documentation du projet

État au 2026-12-16. Version 2.0.1 (plugin renommé `ottho-marketing`, ADR 0004).

## Objectif

Donner aux élèves de la formation Mastery d'Ottho Academy un plugin marketing complet, qui marche réellement, installable sur Claude Code et sur Codex, et visible sur l'étagère Mastery de la marketplace. Demande de Jeff du 2026-12-16 (audit, propositions challengées par `meta-grill-me`, brief validé).

## Stack

| Élément | Choix | Version |
|---|---|---|
| Format des skills | Agent Skills (`SKILL.md` + frontmatter `name`, `description`) | lu par Claude Code et Codex |
| Plugin Claude | `.claude-plugin/marketplace.json` + `plugins/ottho-marketing/.claude-plugin/plugin.json` | validé par `claude plugin validate` (Claude Code 2.1.295) |
| Plugin Codex | `.agents/plugins/marketplace.json` + `plugins/ottho-marketing/.codex-plugin/plugin.json` | installé par `codex plugin add` (codex-cli 0.172.0) |
| Recette | `tests/check.mjs`, sans dépendance | Node 26.13.1 |
| Services | Buffer (MCP officiel), Brevo (MCP officiel), Treg (MCP), blog au choix | vérifiés le 2026-12-16 |

## Architecture

```text
.claude-plugin/marketplace.json          marketplace Claude (ottho-marketing)
.agents/plugins/marketplace.json         marketplace Codex (ottho-marketing)
plugins/ottho-marketing/
  .claude-plugin/plugin.json             manifeste Claude
  .codex-plugin/plugin.json              manifeste Codex ("skills": "./skills/")
  references/                            règles communes, état, connexions, Buffer, images, panel d'exemple
  skills/<13 skills>/SKILL.md            start, positionnement, panel, panel-audit, voix, calendrier,
                                         blog, programmer, buffer, diffuser, routine, email, bilan
tests/check.mjs                          recette statique (275 contrôles)
assets/                                  couverture de la fiche marketplace
docs/                                    cette documentation
```

## Choix et raisons

| Choix | Raison | Alternatives écartées |
|---|---|---|
| Version 2.0 du plugin existant, renommé `ottho-marketing` | reprend la 1.1.0 ; le nom `marketing` entrait en conflit avec le plugin « marketing » d'Anthropic (ADR 0004) | correctif minimal 1.2 (manques du cours non comblés) ; nouveau plugin (casse le cours) |
| Dépôt `Atlancius/ottho-marketing` | le compte de Jeff n'a que la lecture sur `ottho-nocode` ; décision de Jeff | PR depuis un fork ; demande d'accès en écriture |
| Tout en skills, aucune commande Claude seule | seul format lu à l'identique par Claude Code (`/marketing:<skill>`) et Codex (`$<skill>`) ; recette éprouvée sur Ottho Brain | `commands/*.md` (Claude seul) |
| Buffer garde la programmation en brouillon | gratuit, brouillons natifs, enseigné par trois leçons ; Treg publie en direct | Treg partout ; Treg + Postiz |
| Treg pour images, veille et statistiques | décision de Jeff, lien d'affiliation de Jeff, sans mention (décision de Jeff) | Buffer seul pour les statistiques |
| Outil d'image au choix de l'élève, image de l'article par défaut | demande de Jeff : ne rien imposer (fal, Higgsfield, Magnific, Flora, ChatGPT, Treg) ; le MCP fal de la marketplace ne génère rien | fal obligatoire ; texte seul |
| Brevo pour les emails, sinon texte à coller | MCP officiel, offre gratuite, campagne créée en brouillon par défaut | MailerLite ; texte seul |
| Panel et voix en skills personnels de l'élève | le projet final demande le contenu des deux `SKILL.md` ; Claude lit `~/.claude/skills/`, Codex `~/.agents/skills/` | fichiers `panel.md` dans le projet (version Galaxy) |
| État dans `.marketing/etat.json` | reprise du parcours entre sessions et entre runtimes | aucun état (v1) |

## Provenance et licence

- Reprend et corrige `ottho-nocode/ottho-marketing` 1.1.0 (MIT, Ottho) et ses versions durcies dans Galaxy (`marketing-panel-audit`, modules `marketing-connect-*` et `marketing-schedule-articles` de `community-manager`).
- Contenus nouveaux écrits à partir du module « Claude + Marketing » de la formation Mastery (Ottho).
- Aucun contenu dérivé de Melvynx (AIBlueprint, NowStack) ni du plugin communautaire de Seb. Aucun texte Apache-2.0 recopié : pas de `NOTICE` nécessaire.
- Licence MIT.

## Tester

```bash
node tests/check.mjs
claude plugin validate .
claude plugin validate ./plugins/ottho-marketing
```

Installation sans toucher aux vrais dossiers : voir `essais/RECETTES.md`.

## Registres

- Décisions : `adr/`
- Erreurs et correctifs : `erreurs/REGISTRE-ERREURS.md`
- Essais : `essais/REGISTRE-ESSAIS.md`, recettes `essais/RECETTES.md`, anti-recettes `essais/ANTI-RECETTES.md`
- Historique : `JOURNAL.md`
