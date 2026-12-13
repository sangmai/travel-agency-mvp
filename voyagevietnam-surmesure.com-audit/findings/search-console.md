# Search Console — première lecture de données réelles

13 décembre 2026. Export « Performance on Search », 3 derniers mois, recherche
web. Comparé à l'export du 1er décembre.

C'est la première fois que cet audit dispose d'autre chose que des déductions
structurelles. Plusieurs recommandations antérieures sont confirmées, une est
nuancée.

## Les chiffres

| | 01/12 | 13/12 | |
|---|---|---|---|
| Période | 01/11 → 29/11 | 01/11 → 11/12 | |
| Clics | 19 | **32** | +68 % |
| Impressions | 432 | **907** | +110 % |
| Requêtes distinctes | 99 | **194** | +96 % |
| CTR | — | 3,5 % | |

Les premières données datent du 1er novembre : le site est jeune, et six
semaines ne permettent aucune conclusion sur une tendance saisonnière.

## Ce qui va, et qui était une inconnue jusqu'ici

**L'indexation est complète.** Les 74 pages publiées ont des impressions. Pas
une seule page orpheline aux yeux de Google, pas de problème technique
d'exploration. C'était le point le plus incertain de tous les audits
précédents, faute de données.

**La croissance est réelle et rapide.** Doubler les impressions et les
requêtes en douze jours, c'est ce que fait un site dont le contenu entre
progressivement dans l'index.

## Le vrai sujet : où le site se classe

C'est ici que les données tranchent une question que la structure seule ne
pouvait pas trancher.

### Les requêtes à volume réel, par position

| Position | Impressions | Clics | Requête |
|---|---|---|---|
| 11,4 | 11 | **5** | jasmin travel *(marque)* |
| 24,7 | 26 | **9** | voyage vietnam sur mesure *(marque)* |
| 35,3 | 10 | 0 | circuit sur mesure vietnam |
| 38,8 | 59 | 1 | voyage sur mesure vietnam |
| 49,5 | 8 | 0 | voyage sur mesure au vietnam |
| 49,6 | 8 | 0 | circuit privé vietnam |
| 66,4 | 15 | 0 | circuit vietnam 15 jours |
| 78,2 | 17 | 0 | vietnam hors des sentiers battus |
| 81,6 | 28 | 0 | hors des sentiers battus vietnam |
| 90,0 | 8 | 0 | voyage luxe vietnam |

**Les deux seules requêtes qui rapportent des clics sont des requêtes de
marque.** Quatorze des trente-deux clics viennent du nom de l'agence ou de
celui de l'opérateur. Autrement dit : les gens qui nous connaissent nous
trouvent ; les autres non.

Toutes les requêtes commerciales — celles qui amènent un client qui ne nous
connaît pas — sont entre la position 35 et 90. C'est la page 4 à 9. Personne
n'y va.

Le détail le plus parlant : « voyage vietnam sur mesure » est à la position
24,7 avec 34 % de CTR, et « voyage sur mesure vietnam » — les mêmes mots dans
un autre ordre, donc une requête générique et non de marque — est à 38,8 avec
1,7 %. Le même site, les mêmes mots, et quatorze places d'écart selon que la
requête vise la marque ou le service.

### Les pages proches de la première page

| Position | Impressions | Page |
|---|---|---|
| 8,8 | 20 | `/blog/drone-vietnam-regles/` |
| 9,7 | 35 | `/carte-vietnam/` |
| 9,8 | 20 | `/blog/metro-hanoi-saigon-voyageur/` |
| 13,4 | 72 | `/blog/vols-paris-vietnam/` |
| 19,4 | 42 | `/blog/long-thanh-aeroport-saigon-2027/` |

Quarante-neuf requêtes sont déjà en position 20 ou mieux, dont trente-neuf
entre la 3 et la 15 sans aucun clic.

**Attention à ne pas mal lire ce chiffre.** Presque toutes ces requêtes ont
une à quatre impressions : zéro clic sur deux impressions ne veut rien dire.
Ce n'est pas un problème de titre ou de description, c'est un problème de
volume. Le site gagne beaucoup de requêtes de très longue traîne, qui ne
pèsent presque rien chacune.

La seule exception qui mérite un examen est `/blog/vols-paris-vietnam/` :
72 impressions, position 13,4, zéro clic. Là, le volume est suffisant pour que
l'absence de clic signifie quelque chose. Hypothèse la plus probable : la page
ressort sur « vol paris vietnam pas cher » et « vol france vietnam », des
requêtes de prix, alors que son titre annonce « ce qui change en 2027 ». Le
titre ne répond pas à l'intention.

## Ce que cela change aux recommandations

**Confirmé : écrire plus d'articles n'est pas le levier.** Le contenu existe,
il est indexé, et il se classe immédiatement sur les requêtes peu disputées.
Ce qu'il ne fait pas, c'est franchir la page 4 sur les requêtes commerciales
— et cela ne se règle pas en publiant un quarante-septième article. Cela se
règle en autorité : liens, avis, présence.

C'était l'ordre de priorité défendu dans les fiches précédentes à partir de
la seule structure. Les données le confirment.

**Nuancé : une action de contenu ciblée vaut le coup.** Pas un nouvel article,
mais le titre de `/blog/vols-paris-vietnam/`, deuxième page du site en
impressions et qui n'en tire rien.

## Ce que ces données ne disent pas

Six semaines d'historique, sur un site publié récemment. Aucune de ces
positions n'est stabilisée, et une partie de la croissance des impressions
reflète simplement l'entrée progressive des pages dans l'index plutôt qu'une
amélioration du classement.

L'export ne relie pas les requêtes aux pages. L'hypothèse formulée plus haut
sur `vols-paris-vietnam` est une déduction à partir de deux listes séparées,
pas une mesure.
