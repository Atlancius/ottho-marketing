# ADR 0001 : version 2.0.0 du même plugin, dans un nouveau dépôt

Date : 2026-12-16. Statut : acceptée (Jeff).

## Contexte

Le module « Claude + Marketing » de la formation Mastery enseigne le plugin `marketing@ottho-marketing` (dépôt `ottho-nocode/ottho-marketing`, 1.1.0). Il n'était pas sur la marketplace, et sa 1.1.0 échouait sur Buffer (format d'image), Ghost (paquet inexistant), les images (MCP fal sans génération) et la voix (skill jamais créé). Le compte GitHub de Jeff n'a que la lecture sur `ottho-nocode`.

## Options

1. Version 2.0.0 du même plugin (mêmes noms), dans `ottho-nocode` après obtention d'un accès en écriture.
2. Même chose, par fork et PR vers `ottho-nocode`.
3. Version 2.0.0 dans un nouveau dépôt `Atlancius/ottho-marketing`, adresse changée dans les leçons.
4. Nouveau plugin « auto-marketing » séparé.

## Décision

Option 3, choisie par Jeff. Marketplace et plugin gardent leurs noms (`ottho-marketing`, `marketing`) : les commandes enseignées (`/marketing:panel`, `/marketing:buffer`, `/marketing:diffuser`) restent valables.

## Conséquences

- Les leçons et exercices passent à l'adresse `Atlancius/ottho-marketing`.
- Un élève qui a la 1.1.0 doit d'abord la retirer (même nom de marketplace) : le README et la leçon le disent.
- L'ancien dépôt reste en 1.1.0 tant qu'Ottho ne l'archive pas.
