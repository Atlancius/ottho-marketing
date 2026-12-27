# ADR 0002 : Claude Code et Codex, tout en skills

Date : 2026-12-16. Statut : acceptée (Jeff : « utilisable par Claude et par GPT »).

## Contexte

La 1.1.0 utilisait des commandes `commands/*.md`, lues par Claude Code seul. Jeff veut un plugin déployable quelle que soit l'IA.

## Décision

- Toutes les fonctions sont des skills au format Agent Skills, dans `plugins/ottho-marketing/skills/`.
- Deux manifestes dans le même dossier de plugin (Claude et Codex) et deux marketplaces à la racine.
- Claude Code les expose en `/ottho-marketing:<skill>` (nom du plugin, ADR 0004), Codex en `$ottho-marketing:<skill>` (forme courte corrigée le 2026-12-27, E012).
- Les questions passent par `AskUserQuestion` dans Claude, par le chat dans Codex.
- Testés : Claude Code et Codex. Autres agents (Hermes, OpenClaw, Cursor) : documentés dans le README, non testés.

## Conséquences

- Les références partagées vivent dans `plugins/ottho-marketing/references/` et se lisent par `${CLAUDE_SKILL_DIR}/../../references/` (dans Codex : relatif au dossier du `SKILL.md`).
- Les skills personnels de l'élève (panel, voix) s'écrivent dans `~/.claude/skills/` et `~/.agents/skills/`.
