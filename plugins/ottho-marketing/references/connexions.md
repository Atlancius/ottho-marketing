# Brancher les services (Claude Code et Codex)

Chaque service se branche une fois, en portée utilisateur. Après un ajout, relancer le client pour qu'il charge le serveur.

Règle : aucune clé ne se colle dans le chat ni dans un fichier du projet. Une clé va dans la commande d'ajout (Claude Code) ou dans une variable d'environnement (Codex).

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

1. Dans Brevo : Compte, SMTP et API, Clés API, « Générer une nouvelle clé API », cocher **Create MCP server API key**. Copier la clé tout de suite, elle ne se réaffiche pas.
2. **Claude Code** : `claude mcp add --transport http --scope user brevo https://mcp.brevo.com/v1/brevo/mcp --header "Authorization: Bearer <ta clé MCP>"`. La clé est tapée par l'élève dans son terminal, jamais dans la conversation.
3. **Codex** : mettre la clé dans la variable `BREVO_MCP_KEY` (variable d'environnement de l'utilisateur), puis `codex mcp add brevo --url https://mcp.brevo.com/v1/brevo/mcp --bearer-token-env-var BREVO_MCP_KEY`.
4. **Claude desktop ou web, ChatGPT** : connecteur personnalisé avec l'adresse ci-dessus, authentification OAuth, connexion au compte Brevo.

Source : documentation officielle Brevo, page « Brevo MCP ».

## Le blog

Voir le skill `blog` : Ghost, WordPress, CMS headless, Notion ou fichiers locaux. Aucun paquet officiel `@tryghost/mcp` n'existe : pour Ghost, on passe par une intégration personnalisée et un serveur MCP Ghost dont on a lu la source.

## Vérifier

- Claude Code : `claude mcp list`.
- Codex : `codex mcp list`.
- Dans la conversation : appeler l'outil de compte du service (lecture seule) et afficher le nom du compte.
