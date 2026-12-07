# Netlinking — cibles vérifiées

6 décembre 2026. Chaque cible ci-dessous a été ouverte et vérifiée. Aucune
n'est reprise d'une liste toute faite.

## Ce qui n'a pas pu être mesuré, et ça compte

Aucun outil de backlink n'était exploitable : ni Moz, ni Bing Webmaster, ni
Keywords Everywhere ne sont configurés, et le graphe Common Crawl ne renvoie
rien pour le domaine ni pour cinq concurrents testés — `--top-referrers` y est
de toute façon un no-op, les domaines référents ne sont pas extraits.

Conséquence à garder en tête : **on ne sait pas quels liens le site a déjà**,
ni lesquels les concurrents ont et qu'il n'a pas. Ce qui suit est une liste
d'opportunités vérifiées à la main, pas une analyse d'écart.

## Rappel qui conditionne tout

La licence de tour-opérateur international `48-049/2015/TCDL-GP LHQT` et la
fiche Tripadvisor appartiennent à **Jasmin Travel**, pas à « Voyage Vietnam
Sur Mesure ». Tout annuaire qui demande une licence se remplit donc au nom de
Jasmin Travel. Y déclarer la marque comme opérateur licencié serait une
fausse déclaration.

---

## 1. Petit Futé — la fiche existe et n'a pas de lien

**C'est l'opportunité la plus concrète du lot, et elle est gratuite.**

`petitfute.com/v45017-da-nang/c1122-voyage-transports/c747-tours-operateurs/2032689-jasmin-travel.html`

Vérifié sur la page :

| Champ | Sur Petit Futé | Sur le site |
|---|---|---|
| Adresse | 270, Nguyen Luong Bang, Liên Chieu, Da Nang | 270 Nguyen Luong Bang, Da Nang ✓ |
| Téléphone | **+84 914 025 269** | **+84 935 16 52 84** ✗ |
| Email | info@jasmin-travel.com | contact@voyagevietnam-surmesure.com |
| Site web | **aucun** | — |
| Avis | 0 | — |

Sur la même page de catégorie, neuf agences sont listées et **deux affichent
un lien cliquable** vers leur site (`aucoeurvietnam.com`, `arecatravel.com`).
Le lien est donc possible sur ce support ; il n'a simplement jamais été
demandé.

Deux choses à régler d'un coup : ajouter le site web, et corriger le
téléphone. Un numéro différent entre un annuaire et le site casse la
cohérence NAP, qui est l'un des rares facteurs locaux qui se vérifie à la
lettre. Le bouton « Améliorer cette page » est présent sur la fiche.

## 2. Google Business Profile — pas créé

`docs/google-business-profile.md` est prêt et généré depuis `content/site.json`,
mais la fiche n'existe pas. C'est l'actif local le plus important et il
manque : pas de présence dans le pack local, pas de fiche Maps, pas de canal
d'avis maîtrisé.

Ce n'est pas un backlink au sens strict — le lien est en nofollow — mais pour
une agence locale c'est ce qui rapporte le plus, et c'est gratuit.

La vérification (carte postale, téléphone ou vidéo) ne peut être faite que par
l'établissement lui-même.

## 3. Tripadvisor — fiche existante, 3 avis

`tripadvisor.fr/Attraction_Review-g298085-d11631318-Reviews-Jasmin_Travel-Da_Nang.html`

La fiche existe au nom de Jasmin Travel, 4,7/5 sur 3 avis. À vérifier depuis
un compte propriétaire : le champ « site web » de la fiche, et vers quel
domaine il pointe. Trois avis, c'est peu pour un opérateur depuis 2015 — le
levier est autant la collecte d'avis que le lien.

## 4. CCI France Vietnam — annuaire membres

`ccifv.org/adhesion/annuaire-en-ligne.html`

Vérifié : annuaire public, 277 entreprises, catégorie « Voyages, Tourisme »
présente, et les fiches affichent des liens cliquables vers les sites des
membres. L'adhésion est payante et son tarif n'est pas public.

C'est un lien à acheter au sens littéral, mais ce n'est pas un achat de lien :
on adhère à une chambre de commerce pour ce qu'elle apporte, l'annuaire vient
avec. La distinction tient si l'adhésion a un intérêt par ailleurs. Sinon,
c'est un lien payé déguisé, et il faut le traiter comme tel.

---

## Ce que je ne recommande pas, et pourquoi

Les recherches font remonter plusieurs classements du type « top 10 des
agences francophones au Vietnam » — `idealvoyages.fr`,
`meilleureagencevoyagevietnam.fr`, `meilleuresagencesvoyagevietnam.com`,
ainsi que des comparatifs publiés par des agences concurrentes.

C'est là que se trouvent beaucoup de liens de concurrents, et c'est aussi là
qu'est le risque. La plupart de ces pages sont payantes à l'insertion. Un lien
payé en dofollow est un schéma de liens au sens des règles de Google, et la
sanction porte sur le site qui reçoit le lien.

La question à poser avant toute insertion est simple et tient en une phrase :
**est-ce que je paie, et si oui le lien sera-t-il en `rel="sponsored"` ?** Si
la réponse est « je paie » et « non », il faut refuser.

Je n'ai pas vérifié individuellement le modèle économique de ces sites — l'un
d'eux a coupé la connexion à la lecture. Ils sont nommés ici pour être
examinés, pas pour être démarchés en l'état.

## Ce qui n'est pas une action

La base `csdl.vietnamtourism.gov.vn/dnlh` recense les entreprises licenciées.
Jasmin Travel y figure par le fait de sa licence : il n'y a rien à soumettre,
tout au plus une inscription à vérifier.

---

# Plateformes type « Tourist.com » — ce que j'ai vérifié

7 décembre 2026.

## Le constat qui réoriente la question

**Les places de marché du voyage ne donnent pas de lien.** Ce n'est pas une
opinion, c'est mesuré.

- **TourRadar**, page destination Vietnam : zéro lien sortant vers le site
  d'un opérateur. Les seuls liens externes de la page sont quatre numéros de
  téléphone.
- **Evaneos** : la candidature « agence locale » existe bien et le processus
  est documenté, mais le modèle est le même — le voyageur réserve chez
  Evaneos, pas chez l'agence. S'y ajoute une contrainte commerciale explicite
  dans leurs conditions : l'agence s'engage à appliquer aux clients Evaneos
  les mêmes tarifs qu'en direct.
- **Viator et GetYourGuide** : la relation existe déjà, dans l'autre sens —
  le site est leur affilié.

Une place de marché est un canal de vente. Elle capte le trafic et la
réservation, et elle n'a aucun intérêt à renvoyer le visiteur vers le site de
l'agence. Y adhérer peut se décider sur la marge et le volume ; cela ne se
décide pas sur le référencement.

Pour Evaneos en particulier, la parité tarifaire mérite un calcul avant toute
chose : elle interdit de vendre moins cher en direct que via la place de
marché, alors que le direct est précisément ce que ce site construit.

## Les plateformes qui donnent vraiment un lien

Elles ne sont pas des places de marché, et c'est justement pour ça qu'elles
lient.

| Plateforme | Lien vers le site | Coût | État |
|---|---|---|---|
| Petit Futé | oui (2 agences sur 9 l'ont) | gratuit | fiche existante, **sans lien** |
| Tripadvisor | oui, champ « site web » | gratuit | fiche existante, 3 avis |
| Google Business Profile | oui (nofollow) | gratuit | **non créée** |
| CCI France Vietnam | oui, cliquable | adhésion payante | catégorie « Voyages, Tourisme » |
| PATA | annuaire membres | adhésion payante | organisme sectoriel Asie-Pacifique |
| VISTA | annuaire membres | adhésion | association nationale vietnamienne |

PATA et VISTA ont un second usage : les opérateurs vietnamiens affichent
couramment leurs adhésions (VISTA, PATA, ASTA, VCCI) comme preuve de
sérieux. Le bénéfice est autant la confiance que le lien.

## Non vérifiés

`bookmundi.com` et `yellowpages.com.vn` n'ont pas pu être ouverts : la
navigation vers ces domaines est refusée par les permissions du navigateur.
Ils sont plausibles mais je ne les ai pas constatés.

## Ce que je ferais à votre place, dans cet ordre

1. **Petit Futé** — ajouter le site, corriger le téléphone. Gratuit, la fiche
   existe déjà, et deux concurrents de la même page ont le lien.
2. **Google Business Profile** — la fiche est prête dans le dépôt, elle n'est
   pas créée.
3. **Tripadvisor** — vérifier le champ site web depuis le compte propriétaire,
   et travailler la collecte d'avis : trois avis depuis 2015, c'est le vrai
   sujet.
4. **Une adhésion sectorielle**, VISTA ou PATA, si le budget le permet — pour
   la preuve de sérieux autant que pour le lien.
5. **Les places de marché**, seulement si le calcul de marge tient. Pas pour
   le référencement.

Et le levier que personne ne vend : les quarante-six trajets sourcés publiés
sur ce site sont une donnée que les forums et les blogs citent volontiers
quand on la leur signale. C'est le seul type de lien qui ne se demande pas.
