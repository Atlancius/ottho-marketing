# Brancher les services (Claude Code et Codex)

Chaque service se branche une fois, en portée utilisateur. Après un ajout, relancer le client pour qu'il charge le serveur.

Règle : aucune clé ne se colle dans le chat ni dans un fichier du projet. Une clé ne s'écrit pas non plus dans une commande : elle resterait dans l'historique du terminal. Se connecter dans le navigateur quand c'est possible. Sinon, la clé va dans une variable d'environnement, et la commande ne contient que le nom de cette variable.

## Buffer (programmer les posts en brouillon)

Compte gratuit sur buffer.com (offre Free). Serveur : `https://mcp.buffer.com/mcp`.

- **Claude Code** : `claude mcp add --transport http --scope user buffer https://mcp.buffer.com/mcp`, puis `/mcp`, choisir `buffer`, se connecter dans le navigateur (OAuth, aucune clé).
- **Codex** : `codex mcp add buffer --url https://mcp.buffer.com/mcp`, puis `codex mcp login buffer` pour se connecter dans le navigateur.
  - Si la connexion échoue : créer une clé dans les réglages API de Buffer, la mettre dans la variable `BUFFER_API_KEY`, puis `codex mcp add buffer --url https://mcp.buffer.com/mcp --bearer-token-env-var BUFFER_API_KEY`.
- **Claude desktop ou web** : Personnaliser, Connecteurs, Buffer, Connecter.

## Treg (images, veille et statistiques)

Treg donne accès, avec un seul compte, à la génération d'images, aux données SEO et réseaux sociaux, et aux statistiques de tes propres posts. Paiement à l'appel, sans abonnement, avec un crédit offert à l'inscription.

- **Créer le compte** : https://treg.to/?ref=jeanfrancois-tcznw
- **Claude Code** : `claude mcp add --transport http --scope user treg https://treg.to/mcp/`, puis `/mcp`, choisir `treg`, se connecter dans le navigateur.
- **Codex** : `codex mcp add treg --url https://treg.to/mcp/`, puis `codex mcp login treg`.
- Pour les statistiques de tes posts : dans Treg, connecter tes comptes LinkedIn, Instagram, Facebook ou X (rubrique des connexions de ton compte).
- Prix : Treg affiche le coût d'un appel avant de le lancer. Annoncer ce coût à l'élève avant tout appel payant, et le total avant une série.

## Brevo (emails en brouillon)

Compte gratuit sur brevo.com. Serveur : `https://mcp.brevo.com/v1/brevo/mcp`.

**Connexion dans le navigateur (à essayer d'abord, aucune clé)** :

- **Claude Code** : `claude mcp add --transport http --scope user brevo https://mcp.brevo.com/v1/brevo/mcp`, puis `/mcp`, choisir `brevo`, se connecter.
- **Codex** : `codex mcp add brevo --url https://mcp.brevo.com/v1/brevo/mcp`, puis `codex mcp login brevo`.
- **Claude desktop ou web, ChatGPT** : connecteur personnalisé avec l'adresse ci-dessus, connexion au compte Brevo.

**Avec une clé, si la connexion dans le navigateur est refusée** :

1. Dans Brevo : Compte, SMTP et API, Clés API, « Générer une nouvelle clé API », cocher **Create MCP server API key**. Copier la clé tout de suite, elle ne se réaffiche pas.
2. L'élève met lui-même la clé dans la variable `BREVO_MCP_KEY` :
   - Windows : chercher « variables d'environnement » dans le menu Démarrer, « Modifier les variables d'environnement pour votre compte », « Nouvelle », nom `BREVO_MCP_KEY`, valeur : la clé. Fermer puis rouvrir le terminal et l'application.
   - macOS, Linux, pour la session du terminal : taper `read -rs BREVO_MCP_KEY`, coller la clé (elle ne s'affiche pas), Entrée, puis `export BREVO_MCP_KEY`, et lancer `claude` ou `codex` depuis ce même terminal. À refaire à chaque nouveau terminal.
3. Retirer l'essai précédent : `claude mcp remove --scope user brevo` (Claude Code) ou `codex mcp remove brevo` (Codex).
4. **Claude Code**, à copier tel quel, guillemets simples compris (PowerShell, macOS, Linux). Claude Code enregistre le nom de la variable, pas la clé :

   ```text
   claude mcp add --transport http --scope user brevo https://mcp.brevo.com/v1/brevo/mcp --header 'Authorization: Bearer ${BREVO_MCP_KEY}'
   ```

5. **Codex** : `codex mcp add brevo --url https://mcp.brevo.com/v1/brevo/mcp --bearer-token-env-var BREVO_MCP_KEY`.

Sources : documentation officielle Brevo, page « Brevo MCP » ; documentation Claude Code, page « MCP » (variables dans une configuration).

## Le blog

Voir le skill `blog` : Ghost, WordPress, CMS headless, Notion ou fichiers locaux. Aucun paquet officiel `@tryghost/mcp` n'existe : pour Ghost, on passe par une intégration personnalisée et un serveur MCP Ghost dont on a lu la source.

## Vérifier

- Claude Code : `claude mcp list`.
- Codex : `codex mcp list`.
- Dans la conversation : appeler l'outil de compte du service (lecture seule) et afficher le nom du compte.
