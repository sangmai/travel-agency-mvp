# Face à jasmin-travel.com — 17 décembre 2026

Comparaison mesurée entre les deux sites de la même maison :
`voyagevietnam-surmesure.com` (le nôtre, Next.js sur Cloudflare) et
`www.jasmin-travel.com` (celui de l'opérateur, sur Wix).

Ce n'est pas un concurrent : c'est le même métier, la même licence, et les
deux sites se lient déjà l'un à l'autre. Mais ils visent **exactement la même
requête**, et c'est le sujet principal de cette fiche.

---

## Le fait central : deux sites, un seul titre

| | Title |
|---|---|
| Jasmin | `Voyage Vietnam sur mesure \| Agence locale francophone - Jasmin Travel` |
| Nous | `Voyage Vietnam sur mesure, agence locale francophone` |

Les mêmes mots, dans le même ordre. Search Console nous place à la position
**24,7** sur « voyage vietnam sur mesure » et **38,8** sur « voyage sur mesure
vietnam ». Nous ne savons pas où est Jasmin sur ces mêmes requêtes — leur
Search Console ne nous est pas accessible — mais deux pages d'une même maison
qui visent le même intitulé se gênent plus qu'elles ne s'entraident.

C'est la seule conclusion de cette fiche qui appelle une décision humaine
plutôt qu'une correction technique.

---

## Ce que nous faisons mieux

### Technique et performance terrain

| Mesure | Jasmin | Nous |
|---|---|---|
| Poids de la page d'accueil | 1 545 ko | **238 ko** |
| Scripts sur l'accueil | 56 | 83 |
| Données terrain CrUX | **aucune** | LCP 743 ms, CLS 0,00, TTFB 386 ms |
| Variante Markdown pour les IA | non | **oui** (`text/markdown`) |

Le point CrUX mérite d'être lu avec prudence : l'API répond « insufficient
Chrome traffic volume for eligibility » pour jasmin-travel.com. Un domaine de
quatre ans et neuf mois sous le seuil d'éligibilité, pendant qu'un domaine de
six semaines le franchit, est un signal de trafic — mais le seuil exact n'est
pas publié et un site peut entrer et sortir du jeu de données.

### Balises et données structurées

| | Jasmin | Nous |
|---|---|---|
| Longueur du title | 69 c *(tronqué en SERP)* | **52 c** |
| Longueur de la description | 180 c *(tronquée)* | **142 c** |
| Types JSON-LD sur l'accueil | 8 | **21** |
| FAQPage | non | **oui**, 388 questions sur le site |

Leurs fiches circuit portent `TouristTrip` + `Offer`, comme les nôtres : sur
ce point précis nous sommes à égalité.

### Profondeur rédactionnelle

| | Jasmin | Nous |
|---|---|---|
| Mots sur l'accueil | 2 664 | **4 082** |
| Page « 3 semaines » | 1 532 mots | **2 032 mots** |
| Articles de blog | 30 | **54** |

### Qualité du contenu

Neuf paires de billets quasi identiques sur trente, dont **quatre doublons
littéraux** avec le suffixe `-1` :

```
les-secrets-d-un-séjour-sur-mesure-vietnam        + -1
organisez-un-voyage-vietnam-économique-inoubliable + -1
personnalisez-votre-expérience-vietnam-sur-mesure  + -1
circuit-authentique-au-vietnam ↔ circuit-vietnam-authentique
```

C'est le type de duplication que Search Console signale en « Doublon sans URL
canonique sélectionnée par l'utilisateur ». Notre site n'en a aucun : le
script `check-links` vérifie la canonicité des 92 adresses à chaque build.

---

## Ce qu'ils font mieux

### L'âge du domaine, et c'est le point décisif

| | Création | Âge |
|---|---|---|
| jasmin-travel.com | 2 mars 2022 | **4 ans 9 mois** |
| voyagevietnam-surmesure.com | 31 octobre 2026 | **6 semaines** |

Aucune optimisation ne rattrape cela à court terme. C'est le même constat que
celui de `PLAN-SEO-GEO.md` — le site est limité par son autorité, pas par son
contenu — vu sous un autre angle.

### Couverture commerciale

| | Jasmin | Nous |
|---|---|---|
| Adresses au sitemap | **113** | 82 |
| Fiches circuit | **49** | 6 |
| Pays vendus | Vietnam, Cambodge, Laos, Birmanie | Vietnam (+ un combiné Cambodge) |

Leurs quarante-neuf fiches incluent une quinzaine de circuits Cambodge et
Angkor que nous n'avons pas du tout.

### Pages d'atterrissage que nous n'avons pas

**Par région** — nous n'en avons aucune :

```
/voyage-vietnam-ha-noi-ha-long   /voyage-vietnam-hue-hoi-an
/voyage-vietnam-phu-quoc         /voyage-vietnam-sai-gon-me-kong
```

**Par envie** — ils en ont neuf, nous quatre. Manquent chez nous :

```
/voyage-aventure-et-randonnee-viet-nam   (nous avons /trek-vietnam/, proche)
/voyage-bien-etre-detente-et-spa-viet-nam
/voyage-les-plus-belles-plages-vietnam
```

La troisième est à noter : nous venons d'écrire un **article** sur les plages
le 17 décembre, eux ont une **page commerciale**. Ce n'est pas le même objet
et l'article ne la remplace pas.

### Accès agentique

Leur `/_api/mcp` est un vrai point de terminaison MCP, documenté dans leur
`llms.txt` avec cinq outils (`SearchInSite`, `CallWixSiteAPI`…). C'est une
fonction de plateforme Wix, pas un travail de leur part — mais elle existe et
nous n'avons rien d'équivalent.

### Temps au premier octet

0,13 s contre 0,42 s sur un relevé ponctuel : le CDN Wix répond plus vite que
notre Worker, qui s'exécute sur chaque page depuis le passage à
`run_worker_first: ["/*"]`. Nos données terrain restent excellentes (386 ms au
p75), donc ce n'est pas un problème — mais sur cette mesure ils sont devant.

---

## Ce qui existe déjà et qu'il ne faut pas casser

**Jasmin nous lie depuis toutes ses pages.** Deux liens `dofollow` par page —
un dans le menu, un en bouton — vérifiés sur l'accueil, une fiche produit,
l'index du blog et une page envie. Soit de l'ordre de **113 liens entrants
depuis un domaine de quatre ans et demi**.

Mieux : leur JSON-LD nous déclare explicitement comme entité liée.

```json
"subOrganization": {
  "@type": "Organization",
  "@id": "https://voyagevietnam-surmesure.com/#organisation",
  "name": "Voyage Vietnam Sur Mesure",
  "url": "https://voyagevietnam-surmesure.com/"
}
```

C'est un signal d'entité fort, pour Google comme pour les moteurs de réponse,
et il est déjà en place. Nous les citons de notre côté quatre fois sur
l'accueil. La relation est correctement déclarée dans les deux sens.

---

## Ce que cette comparaison ne sait pas

- **Leurs positions.** Nous n'avons pas accès à leur Search Console. Tout ce
  qui concerne « qui ressort devant qui » est une question ouverte.
- **Leur trafic réel.** L'absence de données CrUX est un indice, pas une
  mesure de visites.
- **Leur profil de liens.** Aucun outil de backlinks n'est configuré ici. Un
  domaine de 2022 a probablement des liens que nous n'avons pas, mais le
  nombre est inconnu.
- **Leurs conversions.** Un site plus lourd et moins bien balisé peut
  parfaitement vendre davantage.
