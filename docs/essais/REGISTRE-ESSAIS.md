# Registre des essais

Append-only. Une ligne par essai, retenu ou non.

| # | Date | Essai | Recette | Résultat | Verdict |
|---|---|---|---|---|---|
| 1 | 2026-12-16 | Audit de la 1.1.0 | lecture du dépôt `ottho-nocode/ottho-marketing`, `claude plugin validate`, schéma Buffer, `npm view @tryghost/mcp`, `tools/list` du MCP fal | manifestes valides ; E001 à E004 trouvées | base de la 2.0.0 |
| 2 | 2026-12-16 | Recette statique | `node tests/check.mjs` | 272/275, puis 275/275 après E005 et correction du lien suivi d'un point | retenu |
| 3 | 2026-12-16 | Validation des manifestes | `claude plugin validate .` et `./plugins/marketing` | « Validation passed » ×2 | retenu |
| 4 | 2026-12-16 | Installation locale Codex | `CODEX_HOME` temporaire, `codex plugin marketplace add <dépôt>`, `codex plugin add marketing@ottho-marketing` | installé et activé, 2.0.0, 13 `SKILL.md` dans le cache | retenu |
| 5 | 2026-12-16 | Installation locale Claude | `CLAUDE_CONFIG_DIR` temporaire, `marketplace add`, `install`, `details` | 13 skills, environ 1 200 jetons toujours chargés | retenu |
| 6 | 2026-12-16 | Installation depuis GitHub, comme un élève | dépôt public `Atlancius/ottho-marketing` ; `CODEX_HOME` et `CLAUDE_CONFIG_DIR` temporaires ; `marketplace add` puis `add`/`install` | Codex : installé et activé 2.0.0 ; Claude : 13 skills | retenu |
| 7 | 2026-12-16 | Claude Code sans interface, `--plugin-dir` du dépôt | `claude -p "/marketing:panel-audit ..."` | skill introuvable : le plugin « marketing » d'Anthropic, actif sur le même poste, porte le même nom (E009) | rejeté |
| 8 | 2026-12-16 | Claude Code sans interface, copie renommée `ottho-mkt-test` | `claude -p "/ottho-mkt-test:panel-audit ..."` | audit complet avec le panel d'exemple, avertissement, tableau pondéré 2,25/10 : skill et références chargés | retenu |
| 9 | 2026-12-16 | Codex sans interface, installé depuis GitHub puis retiré | `codex exec "$panel-audit ..."` | audit complet avec Karim, Sophie, Maxime, score 1,65/10, recommandation | retenu |
| 10 | 2026-12-16 | Brevo, campagne en brouillon | compte réel, expéditeur vérifié, sans liste ni date | 1er essai refusé (`tag`, 405, E007) ; 2e : campagne au statut `draft`, aucun destinataire | retenu |
| 11 | 2026-12-16 | Treg, image et statistiques | flux-schnell 4:5 (0,003 $), posts publics Instagram (0,0009 $) | image générée mais adresse signée et temporaire (E008) ; 12 posts avec j'aime et commentaires | retenu avec réserve |
| 12 | 2026-12-16 | Buffer, envoi de média puis brouillons | `upload_asset` sur l'image à la une d'un article public | refusé : la connexion n'a pas le droit `assets` (E006), reconnexion `/mcp` requise | en attente |
| 13 | 2026-12-16 | Après renommage, Claude Code sans interface, plugin « marketing » d'Anthropic actif | `claude -p "/ottho-marketing:panel-audit ..." --plugin-dir plugins/ottho-marketing` | audit complet avec le panel d'exemple : plus de conflit (E009 résolu) | retenu |
| 14 | 2026-12-16 | Installation 2.0.1 depuis GitHub | `CODEX_HOME` et `CLAUDE_CONFIG_DIR` temporaires, `ottho-marketing@ottho-marketing` | Codex : installé et activé 2.0.1 ; Claude : 13 skills | retenu |
| 15 | 2026-12-16 | Buffer, brouillon texte seul (format de `diffuser` et `buffer-posts.md`) | page LinkedIn, `customScheduled` au 21/12 9 h, `schedulingType: automatic`, `saveToDraft: true` | post créé, statut `draft`, `sentAt` vide, date au bon fuseau ; envoi d'image toujours refusé (droit `assets`, E006) | retenu pour le texte, image en attente |
| 16 | 2026-12-27 | Codex 0.172.0, faux modèle local, configuration isolée | `codex exec` avec `$start`, `$positionnement`, `$ottho-marketing:start`, `$ottho-marketing:email` | formes courtes : aucun skill chargé ; formes complètes : skill chargé (E012) | forme complète retenue |
| 17 | 2026-12-27 | Claude Code 2.1.295, clé par variable d'environnement | `claude mcp add ... --header 'Authorization: Bearer ${BREVO_MCP_KEY}'` depuis Git Bash, PowerShell 5.1 et PowerShell 7, serveur MCP factice local | la configuration garde le nom de la variable, le serveur reçoit la valeur, trois fois sur trois | retenu |
