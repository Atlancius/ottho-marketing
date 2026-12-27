# Recettes

## Tester l'installation sans toucher aux vrais dossiers

1. Créer deux dossiers temporaires neufs (ne pas réutiliser un ancien : pas de suppression récursive).
2. Codex : `CODEX_HOME=<temp1> codex plugin marketplace add "<dépôt ou Atlancius/ottho-marketing>"`, puis `CODEX_HOME=<temp1> codex plugin add ottho-marketing@ottho-marketing`, puis `codex plugin list` : statut « installed, enabled », version du manifeste.
3. Claude : `CLAUDE_CONFIG_DIR=<temp2> claude plugin marketplace add <source>`, puis `claude plugin install ottho-marketing@ottho-marketing`, puis `claude plugin details ottho-marketing@ottho-marketing` : 13 skills.

## Vérifier un serveur MCP avant de bâtir dessus

`curl -X POST <url> -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' --data '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'` (suivre les redirections). Un serveur protégé demande une connexion : passer alors par le client MCP.

## Créer un post Buffer en brouillon qui passe

1. `upload_asset` avec l'adresse publique de l'image, attendre `ready`.
2. `create_post` avec `assets: [{ image: { id, metadata: { altText } } }]`, `mode: "customScheduled"`, `dueAt` futur avec décalage, `schedulingType: "automatic"`, `saveToDraft: true`, et le `metadata` du réseau.
3. Relire la réponse : statut brouillon.

## Garder un dépôt public sans adresse personnelle

Avant le premier commit, dans le dépôt : `git config user.email` avec l'adresse `noreply` fournie par GitHub (réglages du compte, « Emails »).

## Écrire un prompt de tâche planifiée qui marche partout

1. Recopier dans le prompt la voix, les identifiants et les sujets : rien à « aller lire » dans un fichier personnel.
2. Y mettre le mot BROUILLON et le bloc SÉCURITÉ de `references/planifier.md`.
3. Chercher les doublons dans le service (posts Buffer, brouillons du blog), pas seulement dans un journal local.
4. Lancer deux fois de suite : le second passage ne doit rien créer.
