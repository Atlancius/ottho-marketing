# Registre des essais

Append-only. Une ligne par essai, retenu ou non.

| # | Date | Essai | Recette | Résultat | Verdict |
|---|---|---|---|---|---|
| 1 | 2026-12-16 | Audit de la 1.1.0 | lecture du dépôt `ottho-nocode/ottho-marketing`, `claude plugin validate`, schéma Buffer, `npm view @tryghost/mcp`, `tools/list` du MCP fal | manifestes valides ; E001 à E004 trouvées | base de la 2.0.0 |
| 2 | 2026-12-16 | Recette statique | `node tests/check.mjs` | 272/275, puis 275/275 après E005 et correction du lien suivi d'un point | retenu |
| 3 | 2026-12-16 | Validation des manifestes | `claude plugin validate .` et `./plugins/marketing` | « Validation passed » ×2 | retenu |
| 4 | 2026-12-16 | Installation locale Codex | `CODEX_HOME` temporaire, `codex plugin marketplace add <dépôt>`, `codex plugin add marketing@ottho-marketing` | installé et activé, 2.0.0, 13 `SKILL.md` dans le cache | retenu |
| 5 | 2026-12-16 | Installation locale Claude | `CLAUDE_CONFIG_DIR` temporaire, `marketplace add`, `install`, `details` | 13 skills, environ 1 200 jetons toujours chargés | retenu |
