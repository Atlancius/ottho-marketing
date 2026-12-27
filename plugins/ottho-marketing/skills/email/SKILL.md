---
name: email
description: "Écrit un email marketing ou une courte séquence (bienvenue, newsletter tirée d'un article, cas client, offre) dans la voix de l'élève : objet, préambule, corps selon l'intention, un seul appel à l'action. Le dépose en campagne BROUILLON dans Brevo, ou donne le texte prêt à coller. Jamais d'envoi. Déclencheurs : écrire ma newsletter, email de bienvenue, séquence email, campagne Brevo, /ottho-marketing:email, $ottho-marketing:email."
---

# Des emails qui se font ouvrir

Lire d'abord `${CLAUDE_SKILL_DIR}/../../references/regles.md`.

L'email est le territoire privé de l'élève : personne ne peut lui retirer sa liste. Ce skill écrit, et **n'envoie jamais** : l'envoi et la programmation se font par l'élève, dans son outil.

## 1. L'intention (une question à la fois)

1. **Quel email ?**
   1. la newsletter de la semaine, tirée du dernier article (recommandé si un article vient de sortir) ;
   2. un email de bienvenue pour les nouveaux inscrits ;
   3. un cas client (avant, après, ce qui a changé) ;
   4. une offre ;
   5. une courte séquence (3 à 5 emails : bienvenue, utilité, preuve, offre).
2. **À qui ?** La liste ou le segment, et le persona visé (lire le panel).
3. **L'action attendue**, une seule : lire l'article, répondre, réserver, acheter.
4. **La matière** : l'article (via `blog.json` ou collé), le cas client réel, le détail de l'offre. Ne jamais inventer un témoignage, un chiffre, une remise ou une date limite : marquer `[à fournir]`.

## 2. Écrire

Lire `ma-voix` (ou `skills_perso.voix`) avant d'écrire.

- **Objet** : en proposer cinq, dans trois registres (l'inquiétude, la curiosité, l'utilité). Garder le plus court et le plus intrigant. « Newsletter n°45 » ne promet rien.
- **Préambule** (les 50 premiers caractères visibles avant l'ouverture) : il prolonge l'objet, il ne le répète pas.
- **Ouverture** : une question, un chiffre ou une scène. Jamais « J'espère que tu vas bien ».
- **Corps selon l'intention** :
  - faire connaître : donner sans vendre, une prise de conscience, trois changements concrets, finir sur une question ;
  - faire réfléchir : l'histoire d'un client réel, avant et après chiffrés, ce qui a fait la différence, lien vers le cas complet ;
  - faire acheter : l'offre, son contenu, le prix, la limite s'il y en a une vraie, un bouton, un post-scriptum qui lève la dernière objection.
- **Un seul appel à l'action.** Un email qui demande trois choses n'en obtient aucune.
- 150 à 250 mots pour une newsletter, aucun tiret cadratin.

Afficher l'email (objet retenu, préambule, corps), proposer de le passer au panel (`panel-audit`), reboucler jusqu'à l'accord de l'élève.

Pour une séquence : un tableau `# | Objet | But | Délai | Appel à l'action`, puis chaque email en entier, et la règle de sortie (on sort de la séquence dès que l'action est faite).

## 3. Déposer

Selon `outils.email` dans `.marketing/etat.json` (sinon, demander) :

### Brevo (campagne en brouillon)

1. Brevo pas encore branché : suivre `${CLAUDE_SKILL_DIR}/../../references/connexions.md`, section Brevo.
2. Lire le compte Brevo et **annoncer son nom** ; le faire confirmer avant toute création.
3. Lire les expéditeurs : n'utiliser qu'un expéditeur actif et vérifié. Aucun : expliquer comment en ajouter un dans Brevo (Expéditeurs et IP) et s'arrêter.
4. Lire les listes et faire choisir la liste destinataire (identifiant issu de la liste, jamais deviné).
5. Mettre le corps en HTML simple (paragraphes, un lien ou un bouton, pas de mise en page compliquée). Le pied de page de Brevo ajoute l'adresse de l'expéditeur et le lien de désinscription : ne pas les retirer.
6. Créer la campagne avec : nom (`<date> <sujet>`), expéditeur (par son identifiant), objet, préambule, contenu HTML, liste. **Ne jamais passer de date d'envoi** ni l'option d'envoi au meilleur moment : la campagne reste en brouillon. Ne pas passer d'étiquette (`tag`) : l'offre gratuite de Brevo la refuse (erreur 405).
7. Relire la campagne créée : statut brouillon. Donner son nom à l'élève.

> « Ta campagne "<nom>" t'attend en brouillon dans Brevo, rubrique Campagnes. Envoie-toi un test depuis Brevo, relis sur ton téléphone, puis programme-la toi-même. »

Une séquence automatique (bienvenue) se construit dans les automatisations de Brevo : donner les textes et les délais, et les étapes à suivre dans Brevo. Le skill ne crée pas l'automatisation.

### Texte à coller

Donner objet, préambule et corps prêts à coller, en texte simple et en HTML simple. Rappeler : expéditeur identifiable et lien de désinscription obligatoires dans tout email marketing.

## 4. Mesurer ensuite

Repères d'un email en bonne santé : 25 à 35 % d'ouverture, 3 à 5 % de clic, 1 à 2 % de conversion. L'ouverture est un signal bruité (certaines messageries préchargent les images) : juger d'abord sur les clics. Sous les repères : retravailler l'objet, puis le contenu. Le skill `bilan` lit ces chiffres dans Brevo.

Passer `etapes.email` à `fait`.
