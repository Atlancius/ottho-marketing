# État du parcours : `.marketing/etat.json`

Écrit par `start`, mis à jour par chaque skill à la fin de son étape. Il permet de reprendre le parcours dans une nouvelle session, sur Claude Code comme sur Codex.

```json
{
  "version": 2,
  "activite": "coach sportif pour femmes de 45 à 60 ans",
  "runtime": ["claude", "codex"],
  "etapes": {
    "positionnement": "fait",
    "panel": "fait",
    "voix": "a_faire",
    "calendrier": "a_faire",
    "blog": "a_faire",
    "buffer": "a_faire",
    "diffuser": "a_faire",
    "email": "a_faire",
    "programmer": "saute",
    "routine": "a_faire",
    "bilan": "a_faire"
  },
  "outils": {
    "images": "article",
    "email": "brevo",
    "statistiques": "treg",
    "blog": "ghost"
  },
  "skills_perso": {
    "panel": "panel-coaching",
    "voix": "ma-voix"
  },
  "mis_a_jour": "2026-12-16"
}
```

Valeurs d'une étape : `a_faire`, `en_cours`, `fait`, `saute` (l'élève a choisi de passer).

Valeurs de `outils.images` : `article`, `treg`, `fal`, `higgsfield`, `magnific`, `flora`, `chatgpt`, `autre`, `aucune` (voir `images.md`).

Valeurs de `outils.email` : `brevo`, `texte`.

Valeurs de `outils.statistiques` : `treg`, `buffer`.

Règles :

- Ne jamais y écrire de secret.
- Si le fichier n'existe pas, le skill appelé seul fonctionne quand même : il pose les questions dont il a besoin et crée le fichier.
- Un champ inconnu est conservé tel quel.
