# Audit SEO — voyagevietnam-surmesure.com

Ré-audit du 19 novembre 2026. Le précédent date du 18 novembre, celui d'avant
du 31 octobre ; les versions intégrales restent dans l'historique git de ce
fichier.

Toutes les mesures ont été relevées sur le site déployé. Là où un chiffre vient
d'un outil tiers, l'outil est nommé.

---

## Synthèse

**Score de santé SEO : 90/100** — identique au 18 novembre, mais pour des
raisons différentes. Deux mouvements opposés s'annulent.

| Catégorie | Poids | 31 oct | 18 nov | 19 nov | Ce qui a bougé |
|---|---|---|---|---|---|
| SEO technique | 22 % | 90 | 96 | **96** | Inchangé. 0 lien cassé sur 69 pages |
| Qualité du contenu | 23 % | 78 | 84 | **86** | 40 → 68 pages, dossiers chiffrés et sourcés |
| SEO on-page | 20 % | 93 | 94 | **82** | 33 réserves de longueur sur 68 pages |
| Données structurées | 10 % | 72 | 92 | **94** | 0 bloc JSON-LD invalide sur tout le site |
| Performance | 10 % | 88 | 82 | **95** | Données terrain CrUX disponibles, toutes au vert |
| Préparation IA | 10 % | 80 | 84 | **88** | 388 questions FAQ, 87 tableaux |
| Images | 5 % | 92 | 90 | **90** | Inchangé |

### Le fait principal : les données terrain sont arrivées

Le 18 novembre, CrUX répondait « insufficient traffic ». Ce n'est plus le cas,
et ce que disent les utilisateurs réels contredit le laboratoire :

| Métrique | Labo (Lighthouse mobile bridé) | Terrain (CrUX p75) | Verdict Google |
|---|---|---|---|
| LCP | 3,2 à 3,4 s | **736 ms** | Bon — 99,1 % des visites |
| CLS | 0 | **0,00** | Bon — 96,8 % des visites |
| FCP | 1,1 s | **695 ms** | Bon — 98,4 % des visites |
| TTFB | — | **459 ms** | Bon — 94,6 % des visites |

C'est le terrain que Google utilise pour les Core Web Vitals, pas le
laboratoire. La note de performance du 18 novembre, 82, avait été posée sur du
labo seul faute de mieux : elle sous-estimait la réalité.

**Réserve importante** : ces valeurs sont au niveau de l'origine, pas de l'URL.
CrUX est interrogé par URL puis retombe sur l'origine ; la page d'accueil et un
article de blog renvoient des chiffres identiques, ce qui prouve le repli. On
peut donc dire que le site est bon ; on ne peut pas encore isoler le nouveau
gabarit de blog.

Cela corrige aussi un avertissement que j'avais donné : le bandeau photo
introduit sur les articles fait bien de l'image l'élément LCP, mais rien dans
le terrain ne montre que cela ait dégradé quoi que ce soit.

---

## Ce qui ne va pas

### 1. Trente-trois réserves de longueur, toutes sur le même lot d'articles — High

C'est le seul vrai problème de ce ré-audit, et il est mécanique.

| Défaut | Pages |
|---|---|
| Titre au-delà de 60 caractères | 9 |
| Description au-delà de 160 caractères | 24 |
| Description trop courte | 0 |
| H1 absent ou multiple | 0 |

Les pires cas :

| Longueur | Page |
|---|---|
| 79 c | `/blog/que-rapporter-de-hoi-an/` |
| 77 c | `/blog/voyage-sur-mesure-ou-circuit-organise/` |
| 74 c | `/blog/tet-trung-thu/` |
| 224 c | `/blog/luxe-vietnam-etapes-sans-cinq-etoiles/` |
| 223 c | `/blog/fetes-da-nang/` |
| 217 c | `/blog/provinces-vietnam-fusion/` |

Un titre de 79 caractères est tronqué dans les résultats ; une description de
224 l'est aussi, et c'est la phrase qui décide du clic.

Le point qui compte pour la suite : **aucune des cinq pages écrites avec
mesure de longueur n'y figure**. Le défaut n'est pas dans le gabarit, il est
dans le fait qu'un lot d'articles a été rédigé sans passer la mesure. Corriger
les trente-trois à la main réglerait aujourd'hui sans empêcher demain.

### 2. Une page liée mais absente du sitemap — Low

Le crawler en signale une. Elle est atteignable, donc indexable, mais elle ne
figure pas dans le plan du site.

### 3. Quelques photos lourdes — Low

Cinq fichiers servis dépassent 400 Ko, le plus lourd à 620 Ko
(`hue-1920.webp`). Sans effet visible sur le terrain — le LCP est à 736 ms —
donc à traiter par confort, pas par urgence.

---

## Ce qui va, et qui a été vérifié plutôt que supposé

- **0 lien interne cassé** sur 69 pages parcourues.
- **0 bloc JSON-LD invalide** sur l'ensemble du site. Couverture : 66 FAQPage,
  66 BreadcrumbList, 38 BlogPosting, 20 Article, 6 TouristTrip, et une seule
  entité Organization / TravelAgency.
- **388 questions balisées FAQPage, 388 `<details>` rendus** : le balisage et
  la page disent exactement la même chose. C'est la condition pour que le
  balisage FAQ ne soit pas considéré comme trompeur.
- **87 tableaux** au format que les moteurs de réponse citent le plus
  volontiers.
- **Tous les en-têtes de sécurité** présents : HSTS, nosniff, politique de
  référent, politique de permissions.
- **0 page sans H1 unique** sur 68.
- **11 images sans texte alternatif** — vérifié : il s'agit du fond
  décoratif du formulaire de devis, déclaré `decorative`. Un `alt` vide y est
  la bonne réponse, pas un défaut. Mon propre contrôle les comptait à tort.

---

## Ce qui n'a pas pu être mesuré

- **Search Console et GA4** : aucun compte de service configuré. Pas
  d'indexation réelle, pas de requêtes, pas de trafic organique. C'est le
  principal angle mort de cet audit, et le même qu'au 18 novembre.
- **CrUX par URL** : seules les valeurs d'origine sont disponibles. Le nouveau
  gabarit de blog ne peut pas encore être isolé.
- **Backlinks** : aucune clé Moz ni Bing configurée.
