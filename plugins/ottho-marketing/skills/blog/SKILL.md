---
name: blog
description: "Branche le blog de l'élève pour que l'IA sache lire le dernier article publié et écrire des brouillons : Ghost, WordPress, CMS headless, Notion ou fichiers locaux. Teste la lecture et écrit blog.json, sans aucune clé dedans. Déclencheurs : brancher mon blog, blog.json, lire mes articles, /ottho-marketing:blog, $ottho-marketing:blog."
---

# Brancher le blog

Lire d'abord `${CLAUDE_SKILL_DIR}/../../references/regles.md`.

Les skills `diffuser`, `programmer` et `routine` ont besoin de deux choses : savoir **où écrire** un article, et savoir **lire le dernier publié**. Ce skill établit ce lien une fois. Durée : 5 à 15 minutes.

## Garde-fous

- Aucune clé API dans un fichier du projet ni dans le chat. Les clés vivent dans la configuration du client MCP ou dans une variable d'environnement. `blog.json` ne contient que des adresses publiques et le nom du mode.
- Aucune publication ici : on lit, on configure, on teste.

## 1. La plateforme

> « Où vit ton blog ? ghost, wordpress, headless (ton contenu est dans un CMS, affiché par ton site), notion, autre, ou aucun ? »

Si **aucun** : deux options.
1. Installer un blog d'abord (le module « Claude + Blog » de la formation et le plugin Ottho Blog couvrent Ghost).
2. Continuer en mode fichiers (recommandé pour avancer) : les articles s'écrivent en markdown dans `articles/`, l'élève les publie à la main. Noter `"mode": "fichiers"` et passer à l'étape 4.

## 2. L'accès

- **Ghost** : dans Ghost Admin, Réglages, Intégrations, « Ajouter une intégration personnalisée ». On obtient une clé Admin (écriture) et une clé Content (lecture). Il n'existe **pas** de paquet officiel `@tryghost/mcp` : choisir un serveur MCP Ghost en lisant sa source et sa date de mise à jour, puis y placer les clés (configuration du client MCP ou variables d'environnement). Si l'élève a le plugin Ottho Blog, réutiliser la connexion déjà faite. Sans serveur MCP : la lecture marche aussi par l'API Content publique (`https://<domaine>/ghost/api/content/posts/?key=<clé Content>&limit=1`), à appeler depuis le terminal, la clé restant dans une variable d'environnement.
- **WordPress** : API REST (`https://<domaine>/wp-json/wp/v2/posts`). Lecture publique sans clé. Écriture de brouillons : mot de passe d'application (profil utilisateur WordPress), stocké dans une variable d'environnement. Mode `rest`.
- **Headless** : demander où vit le contenu (le CMS) et comment le site le lit. On écrit dans le CMS, pas dans le code du site.
- **Notion** : vérifier qu'un connecteur Notion est branché, demander l'adresse de la base d'articles.
- **Autre** : flux RSS pour la lecture (`/rss`, `/feed`), mode `fichiers` pour l'écriture.

## 3. Le test de lecture (obligatoire)

Lire le dernier article publié et afficher : titre, date, adresse publique, image à la une (si elle existe), 200 premiers caractères. Échec : corriger avant de continuer (causes fréquentes : espace en trop dans une clé, `/` final dans l'adresse, intégration désactivée).

## 4. Écrire `blog.json`

À la racine du projet :

```json
{
  "mode": "ghost",
  "url_publique": "https://blog.exemple.com",
  "lecture": "serveur MCP ghost",
  "ecriture": "serveur MCP ghost, statut draft",
  "credentials": "configuration du client MCP (serveur ghost)",
  "statut_par_defaut": "draft",
  "dernier_test": "2026-12-16"
}
```

`credentials` dit **où** sont les clés, jamais leur valeur. `statut_par_defaut` reste `draft`.

## 5. Clôture

Passer `etapes.blog` à `fait` dans `.marketing/etat.json` et noter `outils.blog`.

> « Ton blog est branché en mode <mode>. Dernier article lu : <titre>. Suite : brancher Buffer (/ottho-marketing:buffer ou $ottho-marketing:buffer). »
