# Anti-recettes

## Mettre une adresse d'image directement dans un post Buffer

- **Cause de l'échec** : le serveur MCP Buffer n'accepte que des médias envoyés au préalable (identifiant).
- **Signe d'alerte** : erreur de validation sur `assets`, ou posts Instagram refusés.
- **À la place** : `upload_asset`, puis l'identifiant (`references/buffer-posts.md`).

## Compter sur le MCP « fal » de la marketplace pour générer des images

- **Cause** : c'est le serveur de la documentation fal, il ne génère rien.
- **Signe d'alerte** : seuls `search_fal` et `query_docs_filesystem_fal` apparaissent.
- **À la place** : laisser l'élève choisir son générateur, image de l'article par défaut.

## Écrire une commande Claude seule (`commands/*.md`) dans un plugin multi-IA

- **Cause** : Codex ne lit pas les commandes Claude.
- **À la place** : un skill par fonction ; Claude l'expose en `/<plugin>:<skill>`.

## Supprimer un dossier de test avec une suppression récursive

- **Cause** : une erreur de chemin efface autre chose, sans corbeille.
- **À la place** : un nouveau dossier temporaire à chaque essai, ou `trash`.

## Réécrire un fichier par Python sous Windows sans fixer les fins de ligne

- **Cause** : Python traduit `\n` en `\r\n` à l'écriture en mode texte.
- **Signe d'alerte** : Git annonce « CRLF will be replaced by LF », les regex `\n` échouent.
- **À la place** : `write_bytes`, ou `open(chemin, "w", newline="\n")`.

## Faire lire un skill personnel ou un journal local à une tâche dans le cloud

- **Cause** : la tâche part d'une copie neuve du dépôt. `~/.claude/skills/` et les fichiers écrits au passage précédent n'y sont pas.
- **Signe d'alerte** : posts sans la voix de l'élève, ou le même article diffusé chaque semaine.
- **À la place** : tout recopier dans le prompt, chercher les doublons dans le service (`references/planifier.md`).
