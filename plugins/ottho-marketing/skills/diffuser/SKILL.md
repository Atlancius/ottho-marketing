---
name: diffuser
description: "Transforme un article publié en 3 à 5 posts (un angle et un ton par réseau), avec une image par post selon l'outil choisi par l'élève, et les dépose dans Buffer en brouillons datés après validation des textes. Jamais de publication. Déclencheurs : diffuser mon article, un article en 5 posts, décliner mon article sur les réseaux, /ottho-marketing:diffuser, $ottho-marketing:diffuser."
---

# Un article, cinq posts, cinq images

Lire d'abord `${CLAUDE_SKILL_DIR}/../../references/regles.md`, puis `${CLAUDE_SKILL_DIR}/../../references/buffer-posts.md` (format exact des posts Buffer) et `${CLAUDE_SKILL_DIR}/../../references/images.md` (outil d'image).

L'article est la source, les posts sont des portes d'entrée : chacun donne envie de lire l'article, aucun ne le résume platement. Durée : 10 à 15 minutes.

## Garde-fous (jamais contournés)

- `saveToDraft: true` sur **chaque** post. Rien n'est publié ni mis en file. L'élève ouvre Buffer, relit, approuve un par un.
- **Validation des textes avant tout envoi.** Pas de mode automatique ici (la version sans questions, c'est le skill `routine`).
- Aucun tiret cadratin ni demi-cadratin dans les posts.
- Un identifiant de canal vient de la liste des canaux, jamais deviné.
- Images : uniquement via l'envoi de média Buffer, puis l'identifiant (jamais une adresse directe dans le post).

## Prérequis

Lire `buffer.json`, `blog.json` et `.marketing/etat.json` : ne pas redemander ce qu'ils contiennent.

| Élément | Si absent |
|---|---|
| `buffer.json` et serveur Buffer | bloquant : lancer `buffer` d'abord |
| `blog.json` | non bloquant : proposer `blog`, ou laisser coller le texte |
| outil d'image (`outils.images`) | poser la question de `images.md` et l'enregistrer |
| skill de voix (`ma-voix`) | non bloquant, mais le signaler : sans lui, il faut deviner le ton |

## 1. L'article source

> « Quel article on diffuse ? Son adresse, "le dernier" si ton blog est branché, ou colle le texte. »

Récupérer titre, adresse publique, corps et image à la une. L'adresse est obligatoire : chaque post y renvoie. Moins de 300 mots : proposer 3 posts au lieu de 5. Lire `.marketing/diffusion.md` : si l'article y figure déjà, le signaler avant de continuer.

## 2. Les réseaux

Lire le compte Buffer (organisation, fuseau, heure locale, limites), puis les canaux. Demander lesquels utiliser. Un post par canal retenu (3 canaux = 3 posts, ou 5 posts répartis si l'élève veut plusieurs posts par réseau sur la semaine). Vérifier les places libres en file avant d'aller plus loin.

## 3. Les dates

Par défaut : les prochains jours ouvrés à 9 h, heure locale du compte, un post par jour. `dueAt` au format ISO 8601 avec décalage, calculé depuis l'heure courante du compte, toujours dans le futur. Afficher le planning, laisser ajuster.

## 4. Les posts

Lire `ma-voix` s'il existe. Un angle différent par post, jamais le même texte décliné :

1. **Le problème** : la douleur que l'article résout, posée crûment.
2. **Le contre-pied** : une croyance courante que l'article démonte.
3. **L'histoire** : un cas concret, un avant et un après, un chiffre vécu (tiré de l'article, jamais inventé).
4. **La liste** : trois points numérotés.
5. **La coulisse** : comment on en est arrivé à écrire ça.

| Réseau | Longueur | Ton |
|---|---|---|
| LinkedIn | 150 à 250 mots, lignes courtes | professionnel, première personne, une leçon |
| X | 280 caractères, ou un fil court | direct, une idée |
| Instagram | 100 à 150 mots | l'image d'abord, un texte qui accroche |
| Threads | 100 à 200 mots | conversationnel, une question |
| Facebook | 100 à 200 mots | accessible, on raconte |

Chaque post finit par **un seul** appel à l'action et l'adresse de l'article.

### Validation

Afficher chaque post avec réseau, angle et date, puis :

> « Ça te va ? Réponds : ok pour passer aux images ; "2 : plus court" pour ajuster un post ; "retirer 4" ; "panel" pour faire noter deux posts par ton panel ; annuler. »

**Attendre la réponse.** Reboucler tant que l'élève ajuste. Sur « panel » : suivre `${CLAUDE_SKILL_DIR}/../panel-audit/SKILL.md`.

## 5. Les images

Selon `outils.images` (détail dans `images.md`) :

- `article` : l'image à la une pour tous les posts.
- `treg` : annoncer le prix par image et le total, attendre l'accord, générer une image par post qui traduit **son angle**, au format du réseau.
- outil de l'élève (`fal`, `higgsfield`, `magnific`, `flora`, `autre`) : générer avec l'outil branché, annoncer le coût s'il est payant. Outil absent : le dire, proposer l'image de l'article.
- `chatgpt` : écrire un prompt par post, attendre les fichiers.
- `aucune` : retirer Instagram et TikTok, le dire.

Pour chaque image : l'envoyer à Buffer (`buffer-posts.md`, section 1), attendre le statut `ready`, écrire un texte alternatif qui décrit l'image. Une image ratée n'arrête pas la diffusion : continuer sans image et le signaler. Instagram ou TikTok sans image : retirer ce post.

## 6. Le dépôt dans Buffer

Avant le premier envoi, relire le schéma de l'outil de création de post. Puis, pour chaque post, appliquer `buffer-posts.md` (sections 2 et 3) : `channelId`, texte nettoyé, image par identifiant, `mode: "customScheduled"`, `dueAt`, `schedulingType: "automatic"`, `saveToDraft: true`, et le `metadata` exigé par le réseau (Facebook : `type: "post"` ; Instagram : `type: "post"` et `shouldShareToFeed: true`).

Relire chaque réponse : statut brouillon, canal, date. Un post qui ne serait pas en brouillon : le dire immédiatement.

## 7. Le journal et le rapport

Ajouter une ligne à `.marketing/diffusion.md` (le créer s'il n'existe pas) : date, titre, adresse, posts créés (réseau, date, identifiant), erreurs.

```
Diffusion terminée : <titre>
<adresse>

Brouillons créés dans Buffer :
  LinkedIn   · lun. 9 h · le problème     · image OK
  Instagram  · mar. 9 h · l'histoire      · image OK
  Facebook   · mer. 9 h · la liste        · sans image

Échecs : <réseau et raison, s'il y en a>

À faire : ouvre Buffer, relis chaque brouillon, vérifie le lien,
puis approuve. Rien ne part tant que tu n'as pas cliqué.
```

Passer `etapes.diffuser` à `fait`. Suite proposée : `routine` pour que ça se fasse chaque semaine.

## Vérification finale

- [ ] Angles tous différents, aucune reformulation
- [ ] Adresse de l'article et appel à l'action unique dans chaque post
- [ ] Aucun tiret cadratin
- [ ] Identifiants de canal issus de la liste
- [ ] Dates futures, au fuseau du compte
- [ ] Images envoyées par identifiant, texte alternatif écrit
- [ ] `saveToDraft: true` partout, statut brouillon relu dans chaque réponse
- [ ] Textes validés par l'élève avant l'envoi
