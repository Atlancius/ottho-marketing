# Les images des posts : l'élève choisit son outil

Aucun outil n'est imposé. Le choix se fait une fois (dans `start`, ou au premier `diffuser`), puis s'enregistre dans `.marketing/etat.json`, champ `outils.images`. L'élève peut le changer quand il veut : « change mon outil d'image ».

## La question à poser

« Pour les images de tes posts, tu utilises quoi ? »

1. **L'image de l'article** (recommandé pour démarrer) : on réutilise l'image à la une de l'article. Gratuit, toujours disponible.
2. **Treg** : génération par appel, quelques dixièmes de centime l'image, compte à créer sur https://treg.to/?ref=jeanfrancois-tcznw
3. **Un outil que tu as déjà** : fal, Higgsfield, Magnific, Flora, ou un autre générateur branché à ton IA.
4. **ChatGPT** (abonnement ChatGPT) : je t'écris le prompt, tu génères l'image dans ChatGPT et tu me donnes le fichier.
5. **Pas d'image** : texte seul. Instagram et TikTok sont alors retirés de la diffusion.

## Comment chaque choix fonctionne

| Choix | Ce que fait le skill |
|---|---|
| `article` | Lire l'image à la une de l'article (champ image du blog, ou balise `og:image` de la page publique). L'envoyer à Buffer par son adresse. Une seule image pour tous les posts : varier l'angle par le texte. |
| `treg` | Chercher dans le catalogue Treg un modèle de génération d'image à partir d'un texte. Annoncer le prix par image et le total, attendre l'accord, puis générer (la génération est asynchrone : suivre l'état de la tâche jusqu'à « succeeded »). L'adresse rendue est **signée et expire en 24 heures** : télécharger le fichier tout de suite dans le terminal (macOS, Linux : `curl -fL -o images/<nom>.jpg "<adresse>"` ; Windows : `curl.exe -fL -o images/<nom>.jpg "<adresse>"`, car `curl` seul désigne une autre commande dans PowerShell 5.1), sans l'écrire dans un fichier du projet, puis l'envoyer à Buffer comme fichier local. |
| `fal`, `higgsfield`, `magnific`, `flora`, `autre` | Utiliser l'outil de génération branché à l'IA de l'élève. S'il n'apparaît pas dans les outils disponibles, le dire et proposer `article` pour cette fois. Annoncer le coût s'il est payant. |
| `chatgpt` | Écrire un prompt par post, l'afficher, attendre que l'élève donne le fichier ou son chemin, puis l'envoyer à Buffer comme fichier local. |
| `aucune` | Pas d'image. Retirer Instagram et TikTok de la diffusion et le dire. |

Attention : le serveur MCP « fal » de la documentation fal (`docs.fal.ai/mcp`) ne génère pas d'images, il cherche seulement dans la doc. Pour générer avec fal, il faut un serveur ou une clé de l'API fal.

## Écrire un bon prompt d'image

- Une image par post, qui traduit **l'angle du post** et non le sujet de l'article : cinq images semblables valent une seule image.
- Format selon le réseau : LinkedIn et Facebook 1200 × 627 (environ 1,91:1), X 16:9, Instagram 4:5, Threads 1:1.
- Pas de texte incrusté dans l'image, sauf si l'élève le demande : les générateurs écrivent mal.
- Pas de logo de marque inventé, pas de visage de personne réelle sans son accord.

## Envoyer l'image à Buffer

Toujours via l'envoi de média, puis l'identifiant. Voir `buffer-posts.md`, section 1.
