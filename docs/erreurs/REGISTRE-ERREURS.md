# Registre des erreurs

Append-only. Symptôme, cause, correctif, preuve, prévention.

## E001 : images refusées par Buffer (2026-12-16)

- **Symptôme** : dans la 1.1.0, `/marketing:diffuser` envoyait les images comme une adresse dans le post ; les posts avec image, Facebook et Instagram échouaient.
- **Cause** : le serveur MCP Buffer exige désormais l'envoi préalable du média (`upload_asset`) puis son identifiant (`{ image: { id } }`), et un `metadata.facebook.type`, un `metadata.instagram.type` avec `shouldShareToFeed`.
- **Correctif** : `references/buffer-posts.md` (format vérifié sur le schéma de l'outil le 2026-12-16), consigne de relire le schéma avant le premier envoi, appliquée dans `diffuser` et `routine`.
- **Preuve** : `tests/check.mjs` refuse toute image par adresse directe ; essai réel en brouillon (registre des essais).
- **Prévention** : ne jamais figer un format d'API tiers sans consigne de relecture du schéma.

## E002 : paquet Ghost inexistant (2026-12-16)

- **Symptôme** : `/marketing:blog` 1.1.0 faisait installer un serveur Ghost par un paquet npm.
- **Cause** : le paquet `@tryghost/mcp` n'existe pas (npm 404 le 2026-12-16).
- **Correctif** : intégration personnalisée Ghost, serveur MCP choisi en lisant sa source, ou lecture par l'API Content publique.
- **Preuve** : `npm view @tryghost/mcp` renvoie 404 ; la recette refuse la commande d'installation.
- **Prévention** : vérifier l'existence d'un paquet avant de l'écrire dans un skill.

## E003 : MCP fal qui ne génère rien (2026-12-16)

- **Symptôme** : la 1.1.0 générait les images via « le MCP fal » ; aucune image ne sortait, Instagram tombait.
- **Cause** : le serveur `docs.fal.ai/mcp` (fiche gratuite de la marketplace) n'expose que `search_fal`, `query_docs_filesystem_fal` et `submit_feedback`.
- **Correctif** : outil d'image au choix de l'élève, image de l'article par défaut (`references/images.md`).
- **Preuve** : `tools/list` sur `https://fal.ai/docs/mcp` le 2026-12-16.
- **Prévention** : lister les outils réels d'un serveur MCP avant de bâtir dessus.

## E004 : skill de voix lu mais jamais créé (2026-12-16)

- **Symptôme** : `diffuser` et `programmer` 1.1.0 lisaient `ma-voix`, qu'aucune commande ne créait.
- **Correctif** : skill `voix`, qui écrit `ma-voix` dans les dossiers de skills de Claude et de Codex.
- **Preuve** : le skill existe, la recette vérifie les 13 skills.

## E005 : tirets interdits écrits dans la recette (2026-12-16)

- **Symptôme** : la recette échouait sur son propre fichier (tiret cadratin et emoji d'alerte).
- **Cause** : les séquences d'échappement Unicode des tirets écrites dans le fichier ont été converties en caractères réels à l'écriture.
- **Correctif** : caractères construits par `String.fromCharCode` dans `tests/check.mjs`.
- **Preuve** : 275 contrôles réussis, 0 en échec.
- **Prévention** : dans un fichier qui doit rester sans caractère interdit, construire ces caractères par code.
