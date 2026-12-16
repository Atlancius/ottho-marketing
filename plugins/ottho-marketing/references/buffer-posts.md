# Créer un post Buffer en brouillon (format vérifié le 16 décembre 2026)

Le serveur MCP de Buffer change. **Avant le premier appel de création de la session, lire le schéma de l'outil de création de post** et suivre ce qu'il exige s'il diffère d'ici.

## 1. Les images passent d'abord par l'envoi d'un média

Buffer n'accepte plus une adresse d'image dans le post. Chaque image s'envoie d'abord avec l'outil d'envoi de média (`upload_asset`), puis se rattache au post par son identifiant.

- Image en ligne (adresse publique, directe, durable) : `upload_asset` avec `url` et `organizationId`.
- Fichier sur l'ordinateur : `upload_asset` avec `file: { name, size }` (taille exacte en octets), puis envoyer le fichier en une requête PUT sur l'adresse renvoyée (valable 30 minutes) :
  - macOS, Linux : `curl --fail-with-body -X PUT --data-binary "@<chemin>" "<adresse>"`
  - Windows PowerShell : `Invoke-RestMethod -Method Put -InFile "<chemin>" -Uri "<adresse>"`
- Statut `processing` : vérifier avec `list_assets` jusqu'à `ready` avant de rattacher. `failed` : renvoyer.
- Une adresse signée ou qui expire, une page d'aperçu, un lien de partage : refusés. Télécharger le fichier et passer par `file`.
- Refus « needs additional permissions » (droit `assets`) : la connexion à Buffer est ancienne. Faire reconnecter l'élève (`/mcp` dans Claude, `codex mcp login buffer` dans Codex) en acceptant tous les droits, puis recommencer.

## 2. Les champs du post

| Champ | Valeur |
|---|---|
| `channelId` | identifiant exact renvoyé par la liste des canaux |
| `text` | texte validé par l'élève, nettoyé (aucun tiret cadratin) |
| `assets` | `[{ "image": { "id": "<id renvoyé par upload_asset>", "metadata": { "altText": "<description de l'image>" } } }]`, ou absent sans image |
| `mode` | `customScheduled` |
| `dueAt` | date ISO 8601 avec décalage, dans le futur (`AAAA-MM-JJThh:mm:ss+01:00`) |
| `schedulingType` | `automatic` |
| `saveToDraft` | `true`, **toujours** |

`altText` décrit ce que montre l'image, en une phrase. Ce n'est pas le prompt de génération.

## 3. Ce que chaque réseau exige en plus

| Réseau | Exigence |
|---|---|
| LinkedIn, X, Threads, Bluesky, Mastodon | texte seul accepté |
| Facebook | `metadata.facebook.type` : `post` |
| Instagram | une image (ou vidéo) **et** `metadata.instagram.type` : `post`, avec `metadata.instagram.shouldShareToFeed` : `true`. Compte professionnel (Business ou Creator) obligatoire |
| TikTok | une image ou une vidéo |
| Pinterest | une image et `metadata.pinterest.boardServiceId` (lu dans le détail du canal) |
| Google Business | `metadata.google.type` : `whats_new` |

Aperçu de lien sans image (LinkedIn, Facebook, Threads) : `metadata.<réseau>.linkAttachment: { "url": "<adresse de l'article>" }`. Ne pas l'envoyer avec une image.

`schedulingType: "notification"` (rappel manuel) n'est accepté que pour un profil Instagram personnel, un groupe Facebook, ou sur demande explicite pour Instagram, TikTok, YouTube. Partout ailleurs : `automatic`.

## 4. Après chaque création

Relire la réponse : statut brouillon, bon canal, bonne date. Sinon, noter le réseau et la cause, et ne pas réessayer en boucle. Un post qui n'est pas en brouillon est un incident : le dire tout de suite à l'élève.

## 5. Limites de l'offre gratuite

Ne pas figer de chiffre : lire les limites du plan dans la réponse de l'outil de compte. À titre indicatif, l'offre Free autorise 3 canaux et 10 posts en file par canal.
