# Plan d'action — 6 décembre 2026

Le site est sain. Ce qui lui manque n'est pas de la réparation, c'est de la
circulation : 68 pages publiées, et le maillage interne n'a pas suivi.

Rien n'a changé sur le site depuis l'audit du 19 novembre — 68 URL, 38
articles, les 24 pages signalées alors sont toujours en l'état.

---

## 1. Le blog ne mène nulle part — High, et c'est le premier levier

**29 des 38 articles ne contiennent aucun lien éditorial vers une page
circuit.** Les circuits apparaissent dans le rail, en vignettes, sur toutes
les pages : c'est du gabarit. Un lien de gabarit répété à l'identique sur
trente-huit pages ne dit rien à un moteur, et ne convainc personne.

Deux pertes, pas une :

- **Commerciale.** Le blog est la porte d'entrée — c'est lui qui capte « temps
  de trajet vietnam » ou « quand partir au nord ». Un lecteur arrive, lit
  deux mille mots, et aucune phrase ne lui propose le voyage correspondant.
- **De référencement.** Les pages circuit sont les pages à vendre. Elles ne
  reçoivent presque aucun lien depuis le corps des articles, donc presque
  aucun signal interne.

La liste des 29, avec les lieux que chaque article cite et les deux circuits
qui les recoupent le plus, est dans `findings/liens-manquants.json`.

**Réserve sur cette liste, à lire avant de s'en servir.** Le classement par
lieux communs favorise mécaniquement le circuit le plus large — celui qui
traverse Nord, Centre et Sud recoupe presque tous les articles. Testé deux
fois, par mots-clés puis par lieux, le rapprochement automatique s'effondre
toujours sur le circuit le plus général. Le fichier indique où chercher ; il
ne décide pas. Le circuit retenu et la phrase qui portera le lien sont un
travail éditorial.

Viser un lien contextuel par article, placé dans une phrase qui a une raison
d'exister. Vingt-neuf liens bien posés valent mieux qu'un bloc « Nos
circuits » ajouté en pied d'article, qui redeviendrait du gabarit.

## 2. Trois pages commerciales sans aucun appui éditorial — High

| Page | Liens éditoriaux | Présence |
|---|---|---|
| `/circuit-vietnam-15-jours/` | **0** | pied de page seulement |
| `/que-faire-au-vietnam/` | **0** | pied de page seulement |
| `/vietnam-ou-thailande/` | **0** | pied de page seulement |

Elles ne sont pas orphelines — le pied de page les atteint depuis partout —
mais un lien de pied de page ne porte pas de contexte. `circuit vietnam 15
jours` est une requête à forte intention d'achat, et la page qui y répond
n'est citée par aucun texte du site.

Le matériau existe déjà : l'article `itineraire-vietnam-trop-charge` traite
précisément de ce qui tient en quinze jours, et ne pointe pas vers la page qui
le vend.

## 3. Douze pages à un seul lien entrant — Medium

Onze articles récents et `/voyage-vietnam-famille/` ne reçoivent qu'un lien
éditorial, généralement l'index du blog. Les nouveaux articles citent les
anciens ; l'inverse n'a pas été fait. Ajouter un lien depuis un article
ancien et établi vers chaque nouveau coûte une phrase et répare l'asymétrie.

## 4. Les 33 réserves de longueur du 19 novembre — High, toujours ouvert

9 titres au-delà de 60 caractères, 24 descriptions au-delà de 160, sur 24
pages. Liste dans `findings/longueurs.json`. Inchangé depuis le dernier audit.

Et le même constat qu'alors : le correctif durable est un contrôle de longueur
au prebuild, sans quoi le prochain lot d'articles repartira avec le défaut.

## 5. Brancher Search Console — High, mais c'est du compte, pas du code

Troisième audit de suite où ce point revient. Avec 68 pages et aucune donnée
d'indexation, tout ce qui précède est déduit de la structure du site, jamais
de ce que Google en fait. Un compte de service dans
`~/.config/claude-seo/google-api.json`, son `client_email` autorisé dans
Search Console, et le prochain audit saura enfin ce qui est indexé et sur quoi
le site ressort.

---

## Ce qui n'a pas besoin d'être poussé

- **La profondeur des articles.** Médiane 1 791 mots, le plus court 985. Rien
  de mince.
- **La performance.** LCP terrain 736 ms, CLS 0,00. Le laboratoire affiche
  3,2 s et c'est un leurre : Google note le terrain.
- **Le technique.** 0 lien cassé, 0 JSON-LD invalide, 0 H1 manquant, tous les
  en-têtes de sécurité.
