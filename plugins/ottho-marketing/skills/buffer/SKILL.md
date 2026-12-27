---
name: buffer
description: "Branche Buffer à l'IA (Claude Code ou Codex) via son serveur MCP officiel, vérifie organisation, fuseau, canaux, file et limites du plan, et écrit buffer.json, en lecture seule. Prérequis de diffuser et routine. Déclencheurs : brancher Buffer, connecter mes réseaux, erreur Buffer, /ottho-marketing:buffer, $ottho-marketing:buffer."
---

# Brancher Buffer

Lire d'abord `${CLAUDE_SKILL_DIR}/../../references/regles.md`.

Buffer programme les posts. Ce skill le branche et vérifie que la chaîne tient, avant que `diffuser` s'en serve. Durée : 10 minutes, surtout dans le navigateur.

## Garde-fous

- **Aucun post créé ici.** Configuration et tests en lecture seule.
- Un identifiant de canal vient toujours de la liste des canaux, jamais deviné.
- Aucune clé dans le chat ni dans un fichier du projet.

## 1. Le compte et les réseaux

- Pas de compte : buffer.com, inscription par email ou Google, offre **Free** (gratuite, 3 réseaux, 10 posts en file par réseau à titre indicatif).
- Dans Buffer : Channels, « Connect a channel », autoriser côté réseau, retour sur Buffer avec « Connected ». Trois réseaux au plus.
- Aider au choix avec le panel et `calendrier.md` : trois réseaux où l'élève est bon valent mieux que six où il est absent.
- Instagram exige un compte professionnel (Business ou Creator) pour la publication automatique. C'est une règle des réseaux, aucun outil ne la contourne. TikTok exige une image ou une vidéo.

## 2. Le serveur MCP

Suivre `${CLAUDE_SKILL_DIR}/../../references/connexions.md`, section Buffer, selon l'IA de l'élève :

- Claude Code : `claude mcp add --transport http --scope user buffer https://mcp.buffer.com/mcp`, puis `/mcp`, choisir `buffer`, se connecter.
- Codex : `codex mcp add buffer --url https://mcp.buffer.com/mcp`, puis `codex mcp login buffer`.

Relancer le client après l'ajout.

## 3. Vérifier (lecture seule, dans cet ordre)

1. **Le compte** : l'outil de compte renvoie les organisations (avec les limites du plan), le fuseau et l'heure locale. Plusieurs organisations : demander laquelle, ne jamais choisir seul. Annoncer le nom de l'organisation retenue.
2. **Les canaux** : lister les canaux de cette organisation (nom, réseau, identifiant, statut de connexion).
3. **La file** : compter les posts en attente par canal et comparer aux limites lues à l'étape 1.

Afficher :

```
Organisation : <nom>  (fuseau : Europe/Paris)

Canaux connectés :
  LinkedIn   · <compte>   · 2 posts en file
  Instagram  · <compte>   · 0 post en file   (compte professionnel requis)
  Facebook   · <page>     · 1 post en file

Places libres : <n> sur <total>
```

## 4. Écrire `buffer.json`

À la racine du projet :

```json
{
  "organisation": "<nom>",
  "organisationId": "<24 caractères>",
  "fuseau": "Europe/Paris",
  "canaux": [
    { "service": "linkedin", "nom": "<compte>", "channelId": "<24 caractères>" }
  ],
  "plan": "free",
  "mode_publication": "draft",
  "dernier_test": "2026-12-16"
}
```

Ces identifiants ne sont pas des secrets. La connexion (OAuth ou clé) reste dans la configuration du client MCP. `mode_publication` vaut `draft` et ne change pas.

## Quand ça coince

| Message ou symptôme | Que faire |
|---|---|
| authentification échouée | `/mcp` (Claude) ou `codex mcp login buffer` (Codex), se reconnecter |
| « needs additional permissions » ou droit `assets` manquant | la connexion date d'avant une mise à jour de Buffer : relancer `/mcp` (Claude) ou `codex mcp login buffer` (Codex), se reconnecter et accepter tous les droits demandés |
| serveur buffer introuvable | revoir la commande d'ajout, relancer le client |
| canal non autorisé | l'accès n'a pas été accepté côté réseau : reprendre l'étape 1 |
| trop de posts programmés | limite de file du plan : attendre une publication ou espacer les dates |
| erreur 429 | trop de requêtes : attendre le délai indiqué |
| Instagram refuse | image obligatoire et compte professionnel |

## 5. Clôture

Passer `etapes.buffer` à `fait`.

> « Buffer est branché : <N> réseaux, <M> places libres. Suite : /ottho-marketing:diffuser (ou $ottho-marketing:diffuser) transforme un article en posts, chacun avec son image. Tout arrive en brouillon. »
