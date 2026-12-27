# Ottho Marketing

Plugin **Claude Code** et **Codex** du module « Claude + Marketing » de la formation Mastery d'[Ottho Academy](https://academy.ottho.co).

Treize skills qui montent ta machine marketing de A à Z : positionnement, panel de clients qui te relit, voix, calendrier, articles programmés, un article décliné en posts avec leurs images, emails, routine de chaque semaine et bilan chiffré.

**Rien ne part en ligne sans toi.** Les posts arrivent en brouillon dans Buffer, les articles en brouillon dans ton blog, les emails en brouillon dans Brevo. Aucun skill ne publie, aucun n'envoie.

## Installation

Le plugin s'appelle `ottho-marketing` (et non `marketing`) pour ne pas entrer en conflit avec le plugin « marketing » d'Anthropic.

### Claude Code

```bash
claude plugin marketplace add Atlancius/ottho-marketing
claude plugin install ottho-marketing@ottho-marketing
```

Puis, dans Claude Code : `/ottho-marketing:start`.

### Codex

```bash
codex plugin marketplace add Atlancius/ottho-marketing
codex plugin add ottho-marketing@ottho-marketing
```

Puis, dans Codex : `$ottho-marketing:start` (ou « lance ma machine marketing »).

### Tu avais l'ancienne version (1.1.0, dépôt ottho-nocode)

Retire-la d'abord : l'ancienne source porte le même nom de marketplace.

```bash
claude plugin uninstall marketing@ottho-marketing
claude plugin marketplace remove ottho-marketing
```

Puis installe comme ci-dessus. Tes fichiers (`blog.json`, `buffer.json`, ton panel) restent valables.

### Mettre à jour

- Claude Code : `claude plugin marketplace update ottho-marketing` puis `claude plugin update ottho-marketing@ottho-marketing`.
- Codex : `codex plugin marketplace upgrade ottho-marketing`.

## Les skills, dans l'ordre du parcours

| Claude Code | Codex | Ce que ça fait |
|---|---|---|
| `/ottho-marketing:start` | `$ottho-marketing:start` | Lance ou reprend le parcours, pose les choix de départ, retient où tu en es |
| `/ottho-marketing:positionnement` | `$ottho-marketing:positionnement` | Ta phrase « Je suis X pour Y qui veulent Z, sans W », testée et notée |
| `/ottho-marketing:panel` | `$ottho-marketing:panel` | Construit **ton** panel de 3 clients types, dans un skill à toi |
| `/ottho-marketing:panel-audit` | `$ottho-marketing:panel-audit` | Le panel note un contenu : réaction, note sur 10, verdict, score pondéré |
| `/ottho-marketing:voix` | `$ottho-marketing:voix` | Ton skill `ma-voix`, avec exemples validés et refusés |
| `/ottho-marketing:calendrier` | `$ottho-marketing:calendrier` | 4 semaines de contenu, 3 canaux au plus, 70/20/10 |
| `/ottho-marketing:blog` | `$ottho-marketing:blog` | Branche ton blog (Ghost, WordPress, headless, Notion, fichiers) |
| `/ottho-marketing:programmer` | `$ottho-marketing:programmer` | Un article par semaine, en brouillon, tout seul |
| `/ottho-marketing:buffer` | `$ottho-marketing:buffer` | Branche Buffer, vérifie réseaux et places en file |
| `/ottho-marketing:diffuser` | `$ottho-marketing:diffuser` | Un article devient 3 à 5 posts avec leurs images, en brouillon |
| `/ottho-marketing:email` | `$ottho-marketing:email` | Newsletter, bienvenue, cas client ou offre, en brouillon dans Brevo |
| `/ottho-marketing:routine` | `$ottho-marketing:routine` | La diffusion de chaque semaine, sans toi, en brouillon |
| `/ottho-marketing:bilan` | `$ottho-marketing:bilan` | Ce qui marche, ce qu'on change, et le calendrier ajusté |

## Les tâches planifiées (`programmer` et `routine`)

Tu choisis où elles tournent :

- **sur ton ordinateur** (recommandé) : il doit être allumé, avec l'application Claude ou Codex ouverte ;
- **dans le cloud de Claude** : ordinateur éteint, mais avec les seuls connecteurs de ton compte claude.ai.

Dans les deux cas, le prompt contient tout ce qu'il faut (ta voix, tes canaux, tes sujets) et n'écrit que des brouillons. Détail : [`plugins/ottho-marketing/references/planifier.md`](plugins/ottho-marketing/references/planifier.md).

## Ce qu'il te faut

| Outil | Sert à | Obligatoire |
|---|---|---|
| Claude Code ou Codex | faire tourner les skills | oui |
| [Buffer](https://buffer.com) (offre gratuite) | programmer les posts en brouillon | pour `diffuser` et `routine` |
| Ton blog | lire tes articles, écrire des brouillons | non, tu peux coller le texte |
| [Brevo](https://www.brevo.com) (offre gratuite) | déposer tes emails en brouillon | non, sinon texte à coller |
| [Treg](https://treg.to/?ref=jeanfrancois-tcznw) | images, veille, statistiques de tes posts | non, recommandé pour le bilan |
| Un générateur d'images | images des posts | non : tu choisis (image de l'article, Treg, fal, Higgsfield, Magnific, Flora, ChatGPT, ou aucune) |

Les commandes pour brancher chaque service, sur Claude Code et sur Codex, sont dans [`plugins/ottho-marketing/references/connexions.md`](plugins/ottho-marketing/references/connexions.md).

## Les fichiers écrits dans ton projet

| Fichier | Contenu |
|---|---|
| `.marketing/etat.json` | où tu en es, tes outils choisis |
| `positionnement.md`, `calendrier.md` | ta phrase, ton plan |
| `blog.json`, `buffer.json` | où lire et écrire, tes canaux |
| `.marketing/diffusion.md`, `.marketing/articles.md` | les articles déjà diffusés et déjà écrits (évite les doublons) |
| `.marketing/routine-diffusion.md`, `.marketing/routine-articles.md` | une copie du prompt de tes tâches planifiées |
| `.marketing/bilans/` | tes bilans |

Aucun de ces fichiers ne contient de clé : ils disent **où** vivent tes accès, jamais leur valeur. Ton panel et ta voix sont des skills personnels (`~/.claude/skills/` pour Claude Code, `~/.agents/skills/` pour Codex).

## Autre agent (Hermes, OpenClaw, Cursor…)

Les skills suivent le format ouvert Agent Skills. Pour un agent qui lit ce format, copie le dossier `plugins/ottho-marketing` en entier (les skills lisent `../../references/`) dans son dossier de skills, et branche-lui les mêmes serveurs MCP. Cette voie n'est pas testée par Ottho Academy : Claude Code et Codex le sont.

## Licence

MIT, voir [`LICENSE`](LICENSE). Version 2.1.0, qui reprend et corrige la version 1.1.0 publiée sur `ottho-nocode/ottho-marketing` (MIT, Ottho).
