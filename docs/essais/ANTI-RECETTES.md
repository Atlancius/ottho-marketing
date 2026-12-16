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

- **Cause** : refusé par le garde-fou de sécurité de Jeff.
- **À la place** : un nouveau dossier temporaire à chaque essai, ou `trash`.
