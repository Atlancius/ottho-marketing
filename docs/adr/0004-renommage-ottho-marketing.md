# ADR 0004 : plugin renommé `ottho-marketing`

Date : 2026-12-16. Statut : acceptée (Jeff : « Oui »). Remplace, pour le nom du plugin, la décision « mêmes noms de commandes » de l'ADR 0001.

## Contexte

Le plugin « marketing » d'Anthropic (catalogue Cowork, synchronisé depuis claude.ai) porte le même nom. Quand les deux sont actifs, Claude Code n'en garde qu'un : chez Jeff, les 13 skills d'Ottho Marketing disparaissaient (essai 7, E009). Jeff avait déjà contourné ce conflit en septembre en renommant la 1.1.0 en local.

## Options

1. Garder `marketing` et demander aux élèves de désactiver le plugin d'Anthropic.
2. Renommer le plugin `ottho-marketing`.

## Décision

Option 2. Plugin `ottho-marketing`, marketplace `ottho-marketing`, dossier `plugins/ottho-marketing/`, version 2.0.1.

## Conséquences

- Installation : `claude plugin install ottho-marketing@ottho-marketing`, `codex plugin add ottho-marketing@ottho-marketing`.
- Commandes Claude : `/ottho-marketing:<skill>`. Codex inchangé : `$<skill>`.
- Leçon « Récupérer le plugin » et fiche marketplace mises à jour ; les exercices simulateur gardent leur scénario (non modifiable par le MCP).
- La 1.1.0 (plugin `marketing`) se retire toujours avec `claude plugin uninstall marketing@ottho-marketing`.
