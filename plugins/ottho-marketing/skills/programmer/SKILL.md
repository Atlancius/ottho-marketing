---
name: programmer
description: "Met en place la production automatique d'articles de blog en brouillon : /loop pour un lot en session ouverte, /schedule (Claude) ou une automatisation planifiée (Codex) pour un article par semaine. Rédige le prompt autonome, impose le brouillon, fait un test à blanc. Déclencheurs : programmer mes articles, un article par semaine, routine d'articles, /ottho-marketing:programmer, $programmer."
---

# Programmer la production d'articles

Lire d'abord `${CLAUDE_SKILL_DIR}/../../references/regles.md`.

Objectif : que les articles s'écrivent sans que l'élève y pense chaque semaine, **toujours en brouillon**. Ce skill choisit la mécanique et rédige le prompt qui tournera. Le prompt est la partie qui compte : l'agent démarre sans aucun contexte.

## Garde-fous

- **Brouillon imposé.** La routine tourne sans l'élève : le brouillon remplace sa validation. Le mot BROUILLON figure en toutes lettres dans le prompt.
- **Prompt autonome.** Test : quelqu'un qui ne connaît pas l'activité pourrait-il écrire l'article avec ce prompt seul ? Sinon, l'agent non plus.
- **Fuseau confirmé.** Annoncer l'heure et le fuseau (par exemple « lundi 9 h, heure de Paris ») et les faire valider avant de créer quoi que ce soit.
- **Une heure minimum** entre deux passages d'une routine cloud.
- **Connecteurs minimum.** Une routine cloud peut utiliser en écriture tous les connecteurs qu'on lui laisse : ne garder que le blog.

## 1. Prérequis

`blog.json` doit exister. Sinon : « Il me faut d'abord savoir où écrire : lance /ottho-marketing:blog (ou $blog), puis reviens. »

## 2. La mécanique

> « Tu veux être là pendant que ça tourne ? »

- **Oui, je produis un lot maintenant** : `/loop` dans Claude Code (`/loop 30m <prompt ou commande>`), la session reste ouverte. Recommander 30 minutes entre deux articles : le temps de relire le précédent. Demander combien d'articles. Dans Codex : rejouer le prompt à la main entre deux relectures.
- **Non, je veux un rythme** : routine planifiée.
  - Claude Code : `/schedule` (routine cloud, tourne machine éteinte, demande une connexion claude.ai avec abonnement).
  - Codex : une automatisation planifiée de l'application Codex, avec le même prompt.

## 3. La matière (lire les fichiers avant de demander)

| Élément | Où le trouver |
|---|---|
| Sujets | `calendrier.md` (lignes « article »), ou une liste à demander |
| Audience | le panel (`skills_perso.panel`) |
| Voix | `ma-voix` (`skills_perso.voix`) |
| Destination | `blog.json` |
| Format | longueur, nombre d'intertitres, liens internes (à demander) |
| Interdits | publier, inventer, tournures bannies de la voix |

## 4. Le prompt de la routine

```
Tu tournes en tâche planifiée. Ne pose aucune question.
Si une information manque, arrête-toi et note-le dans .marketing/articles.md.

Tu écris un article pour le blog <URL>.

SUJET
Prends le prochain sujet non traité dans <source>, en vérifiant
.marketing/articles.md (les sujets déjà écrits). Si la liste est vide,
n'écris rien et note-le.

AUDIENCE
<3 personas résumés : douleur, attente, ce qui les fait fuir>

VOIX
Lis le skill ma-voix et respecte-le. <3 règles clés en rappel>

STRUCTURE
- <longueur> mots, un titre qui promet un résultat concret
- <N> intertitres, au moins un exemple chiffré fourni par la source
- Un seul appel à l'action en fin d'article

CE QUE TU NE FAIS JAMAIS
- Publier. L'article part en BROUILLON, sans exception.
- Inventer un chiffre, un prix, une date, une citation ou un témoignage.
- Utiliser un tiret cadratin.

RÉSULTAT
Un BROUILLON dans <destination>, et une ligne ajoutée dans
.marketing/articles.md : date, sujet, titre, lien du brouillon ou erreur.
```

Afficher le prompt complet, puis trois questions : un inconnu pourrait-il écrire l'article avec ça seul ? Le mot BROUILLON y est-il ? Manque-t-il un interdit ?

## 5. Création et test à blanc

Créer `.marketing/articles.md` vide s'il n'existe pas. Confirmer jour, heure et fuseau, puis créer la routine. **Déclencher une fois tout de suite** (« Run now » ou équivalent) et vérifier dans la session de la routine : bon sujet, bonne voix, article **en brouillon**, ligne ajoutée au journal. Un statut vert ne prouve rien : ouvrir le résultat. Si l'article est parti en ligne : tout arrêter, corriger le prompt, retester.

## 6. Clôture

Passer `etapes.programmer` à `fait`.

> « Chaque <jour> à <heure>, un brouillon t'attend dans ton blog. Compte 15 à 20 minutes de relecture. Suite : diffuser chaque article (/ottho-marketing:diffuser ou $diffuser), puis automatiser cette diffusion (routine). »
