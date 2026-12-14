# Plan SEO et GEO — 14 décembre 2026

Premier plan écrit avec des données de performance réelles plutôt qu'avec des
déductions structurelles. Il en sort plus court que les précédents, et dans un
ordre différent.

## Le diagnostic en une phrase

Le site est techniquement sain, complètement indexé, et il se classe
immédiatement sur les requêtes peu disputées — mais **toutes ses requêtes
commerciales sont entre la position 35 et 90**, et aucun article
supplémentaire ne les en fera sortir.

| Requête | Position | Impressions | Clics |
|---|---|---|---|
| jasmin travel *(marque)* | 11,4 | 11 | 5 |
| voyage vietnam sur mesure *(marque)* | 24,7 | 26 | 9 |
| circuit sur mesure vietnam | 35,3 | 10 | 0 |
| voyage sur mesure vietnam | 38,8 | 59 | 1 |
| circuit privé vietnam | 49,6 | 8 | 0 |
| circuit vietnam 15 jours | 66,4 | 15 | 0 |
| hors des sentiers battus vietnam | 81,6 | 28 | 0 |
| voyage luxe vietnam | 90,0 | 8 | 0 |

Quatorze des trente-deux clics viennent du nom de l'agence. Ceux qui nous
connaissent nous trouvent ; les autres non. C'est un problème d'autorité, pas
de contenu.

---

# Partie 1 — SEO

## 1. Les avis, et c'est le verrou de tous les autres — Critique

**Trois avis depuis 2015.** Ce chiffre bloque simultanément :

- le classement Tripadvisor, où la fiche existe déjà ;
- l'intérêt d'une fiche Google Business Profile, qui vit des avis ;
- deux requêtes que le radar remonte — « voyage vietnam sur mesure avis » et
  « agence locale francophone vietnam avis » — sur lesquelles une page sans
  avis ne peut rien ;
- la citation par les moteurs de réponse, qui privilégient les sources
  portant des signaux de confiance vérifiables.

C'est la seule action de cette liste qui débloque quatre choses à la fois, et
elle ne demande ni code ni budget : un message aux voyageurs des douze
derniers mois, avec le lien direct vers la fiche Tripadvisor.

Aucune autre action de ce plan n'a ce rapport effort-résultat.

## 2. Les trois citations gratuites qui n'existent pas encore — Haute

| Action | État | Coût |
|---|---|---|
| Petit Futé : ajouter le site, corriger le téléphone | décidé, formulaire à envoyer | gratuit |
| Google Business Profile : créer la fiche | non créée, valeurs prêtes dans `docs/` | gratuit |
| Tripadvisor : vérifier le champ site web | à faire depuis le compte propriétaire | gratuit |

La fiche Petit Futé mérite une mention particulière : leur propre texte
éditorial, signé « Recommandé petit futé 2026 », se termine par « consultez
les différentes propositions sur son site Internet » — et aucun lien n'y mène.
Pendant ce temps, deux concurrents sont liés douze et huit fois sur cette même
page.

## 3. Trois pages commerciales sans aucun appui interne — Moyenne

Mesuré sur le build, hors rail et hors bande du planificateur, qui sont du
gabarit et ne comptent pas comme des liens éditoriaux :

| Page | Liens éditoriaux entrants |
|---|---|
| `/circuit-prive-vietnam/` | **0** |
| `/que-faire-au-vietnam/` | **0** |
| `/vietnam-ou-thailande/` | **0** |
| `/vietnam-hors-sentiers/` | 2 |

`/circuit-prive-vietnam/` est la plus coûteuse des trois : « circuit privé
vietnam » est une requête réelle, le site est à la position 49,6, et aucun
texte du site ne cite la page qui y répond.

Un lien contextuel depuis un article pertinent coûte une phrase. C'est la même
opération que celle menée sur les vingt-six articles début décembre.

## 4. Ce qu'il ne faut pas faire

**Écrire d'autres articles.** Quarante-six existent, tous indexés, et ils se
classent déjà sur les requêtes qu'ils visent. Le quarante-septième ne touchera
pas aux positions 35-90.

**Courir après les trente-neuf requêtes en position 3-15 sans clic.** Presque
toutes ont une à quatre impressions : zéro clic sur deux impressions ne veut
rien dire. C'est un volume faible, pas un problème de titre.

**Optimiser la performance.** LCP terrain 736 ms, CLS 0. Le laboratoire
affiche 3,2 s et c'est un leurre.

---

# Partie 2 — GEO

## Ce qui est déjà en place, et qui est en avance

| Élément | État |
|---|---|
| `llms.txt` | présent, 24 Ko, identité et licence déclarées |
| Version Markdown de chaque page | servie sur `/blog/slug.md` |
| `Content-Signal` dans robots.txt | `search=yes, ai-input=yes, ai-train=no` |
| Questions FAQPage | 388, concordant exactement avec 388 `<details>` |
| Tableaux | 87, le format que les moteurs de réponse citent le plus |
| Accès des robots IA | autorisé par la règle générale |

C'est plus que ce que font la plupart des sites du secteur. La base n'est pas
le problème.

## 5. Les fichiers de découverte manquants — Basse

`llms-full.txt`, `ai-catalog.json` et les fichiers `/.well-known/` renvoient
404. Le premier est le seul qui vaille l'effort, et il est presque gratuit :
le site génère déjà le Markdown de chaque page, donc un fichier concaténé
découle du script existant.

Effet attendu : faible et non mesuré. À faire quand il n'y a rien de mieux.

## 6. Le vrai manque en GEO : aucune mesure — Haute

Nous ne savons pas si ChatGPT, Perplexity ou les AI Overviews citent ce site,
ni sur quelles questions. Les fichiers `ai-radar` présents dans les
téléchargements ne mesurent rien de tel : ce sont des suggestions de mots-clés
dont la colonne « volume » porte la mention « AI estimate », c'est-à-dire une
estimation produite par un modèle, pas une donnée.

Deux façons d'obtenir une mesure :

- **Search Console**, rapport « Generative AI performance », qui donne les
  impressions dans AI Overviews et AI Mode. Impressions seulement, pas de
  clics ni de requêtes — mais c'est gratuit et la propriété existe déjà.
- **Poser les questions soi-même.** Une dizaine de requêtes types soumises à
  ChatGPT et Perplexity une fois par mois, en notant qui est cité. Artisanal,
  mais c'est une mesure.

Tant qu'aucune des deux n'est faite, toute action GEO reste une hypothèse.

## 7. Ce qui aiderait réellement la citation par les IA

Les moteurs de réponse citent ce qui est vérifiable et attribuable. Le site a
déjà le bon matériel : les quarante-six liaisons sourcées, les tableaux de
nuits par étape, les dates du Tết. Ce qui lui manque est le même que pour le
SEO — des signaux de confiance externes, c'est-à-dire des avis et des
citations sur des sites tiers.

Autrement dit, les points 1 et 2 de ce plan sont aussi le plan GEO.

---

## L'ordre

1. **Les avis.** Un message aux voyageurs de l'année. Débloque quatre choses.
2. **Petit Futé, Google Business Profile, Tripadvisor.** Gratuits, une heure
   chacun, et deux sur trois existent déjà à moitié.
3. **Trois liens internes** vers `/circuit-prive-vietnam/`,
   `/que-faire-au-vietnam/` et `/vietnam-ou-thailande/`.
4. **Brancher la mesure GEO** — rapport Generative AI dans Search Console.
5. **`llms-full.txt`**, si le reste est fait.

Les trois premiers points ne demandent presque pas de code. C'est le signe que
le site n'est plus limité par ce qu'on peut y écrire.

## Ce que ce plan ne sait pas

Six semaines de données, sur un site publié en novembre. Les positions ne sont
pas stabilisées, et une part de la croissance des impressions reflète l'entrée
progressive des pages dans l'index plutôt qu'un gain de classement. Le
prochain export Search Console, dans deux à trois semaines, dira notamment si
le titre de `/blog/vols-paris-vietnam/` modifié le 13 décembre a aidé ou nui.
