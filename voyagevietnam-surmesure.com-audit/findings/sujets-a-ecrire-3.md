# Sujets à écrire — troisième passe, 15 décembre 2026

Les quatre sujets de la deuxième passe sont écrits. Cette passe-ci dispose
d'une source que les précédentes n'avaient pas : les requêtes réelles de
Search Console.

## Méthode, et ce que chaque source a donné

| Source | Résultat |
|---|---|
| **Requêtes Search Console** (194, export du 13/12) | 3 sujets, dont le meilleur |
| **Nos FAQ répétées** | **épuisée** — voir ci-dessous |
| **Sitemaps concurrents** (5 107 URL, 3 sites) | 1 sujet net, beaucoup de bruit |

La source la plus fertile de la deuxième passe — une question posée dans la
FAQ de deux pages ou plus et sans page à elle — ne donne plus rien. Les neuf
questions répétées ont toutes leur page désormais. C'est un résultat en soi :
ce filon est tari, et il ne sert plus à rien de le repasser.

Le scan des concurrents a produit 1 501 slugs « éditoriaux » sur 4 011, dont
206 dont la majorité des mots-clés n'apparaît dans aucun de nos intitulés. La
lecture manuelle en a retenu un seul qui soit à la fois absent chez nous et
présent chez deux concurrents indépendants : `boisson-vietnam`.

---

## Les quatre sujets retenus, et pourquoi

### 1. Une semaine au Vietnam

`circuit vietnam 1 semaine` est dans Search Console. Nous avons des pages
10 jours, 15 jours et 3 semaines ; rien pour sept jours.

L'angle n'est pas « voici votre semaine parfaite » mais le calcul honnête :
sept jours de congés font cinq journées au sol, dont deux amputées. La page
dit ce qui tient, ce qui ne tient pas, et conseille d'attendre à qui peut
disposer de dix jours. C'est une page qui convertit vers `/circuit-vietnam-10-jours/`
autant qu'elle répond à la requête.

### 2. Le Vietnam est-il sûr ?

Aucune requête dans l'export — et c'est justement le point. C'est une question
que l'on pose avant de connaître une agence, donc avant de la chercher par son
nom. Deux concurrents ont des pages sécurité ou pickpockets ; nous n'avions
rien, et le mot « sécurité » n'apparaissait dans aucun de nos 1 131 intitulés.

L'angle : classer les risques par fréquence réelle. La circulation d'abord,
qui concerne tout le monde tous les jours et dont personne ne parle ;
l'agression en dernier, qui n'arrive quasiment pas et qui occupe toutes les
pages du secteur.

### 3. Les boissons du Vietnam

Le seul sujet présent chez deux concurrents indépendants et absent chez nous.
Nous avions le café — une page entière — et rien sur le reste : bia hơi,
trà đá, nước mía, chè, rượu.

Pas de cannibalisation : la page renvoie au café dès le chapô et ne le traite
pas.

### 4. L'héritage français au Vietnam

Le sujet le plus différenciant des quatre, et le seul que des concurrents
traduits de l'anglais traitent mal. Deux concurrents ont chacun deux
« top 10 architecture française » séparés, Hanoï et Saïgon ; aucun ne relie
l'alphabet, le chemin de fer, la cuisine et les bâtiments.

Un lectorat français est la seule audience pour qui ce sujet est
personnel. C'est aussi le type de page que les moteurs de réponse citent
volontiers : dates, lieux, tableau d'origines.

---

## Ce qui n'est pas un article, et vaut mieux qu'un article

**`durable`, `équitable`, `solidaire`.** Trois requêtes dans l'export —
positions 22,4 / 71,2 / 63,3 pour 12 impressions — et aucun de ces trois mots
n'apparaissait dans un seul de nos 1 131 intitulés. La page
`voyage-vietnam-eco-responsable` traite exactement le sujet, en d'autres mots.

Corrigé par une question de FAQ qui distingue les trois notions au lieu de les
empiler. Coût : un bloc. C'est probablement le meilleur rapport effort-effet
de cette liste, et ce n'était pas un manque de contenu.

## Une erreur du plan précédent, corrigée

`PLAN-SEO-GEO.md` recommandait d'ajouter trois liens internes vers
`/circuit-prive-vietnam/`. **Cette page n'existe pas** : elle est déclarée
`published: false` dans `lib/routes.ts` et renvoie 404 en production. Le
constat « 0 lien entrant » était juste, la recommandation ne l'était pas — on
ne lie pas vers un 404.

« circuit privé vietnam » est à la position 49,6 et « circuit individuel
vietnam » apparaît aussi dans l'export. La bonne action est de **créer la
page**, pas de lier vers elle. Même remarque pour les onze autres routes
`published: false`, dont les trois pages légales.

## Écartés, et pourquoi

| Sujet | Raison |
|---|---|
| La tourista | `sante-vietnam` traite déjà l'eau et la glace. Cannibalisation |
| Les applications utiles | Déjà un H2 et une question de FAQ dans `internet-vietnam` |
| La saison des typhons | Recouvre `quand-partir-au-vietnam` |
| Noël au Vietnam | Très saisonnier, faible valeur le reste de l'année |
| Le golf | Pas au catalogue. Décision maintenue depuis la première veille |
| « Vietnam pas cher » | Intention contraire à celle du sur-mesure |

**Runner-up, à écrire ensuite si la série continue :** l'extension balnéaire
après un circuit. Un concurrent l'a, nous avons les photos et les étapes
— Phu Quoc, Quy Nhon, Da Nang —, et c'est le seul sujet de la liste qui vende
directement des nuits supplémentaires. Aucune requête dans l'export, ce qui
est la raison pour laquelle il n'est pas dans les quatre.

## Ce que cette page ne sait pas

Toujours aucun volume de recherche : ni DataForSEO, ni Keywords Everywhere.
Les positions citées viennent de six semaines de Search Console sur un site
publié en novembre, et aucune n'est stabilisée. Les requêtes à une ou deux
impressions ne prouvent rien prises isolément — elles n'ont servi ici qu'à
repérer des grappes.

Et le constat de fond n'a pas changé depuis `PLAN-SEO-GEO.md` : cinquante
articles ne feront pas sortir le site des positions 35-90 sur les requêtes
commerciales. Ces quatre pages couvrent des trous réels, elles ne remplacent
pas les avis et les citations externes.
