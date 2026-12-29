/**
 * The only layer that knows where content comes from. Moving to a CMS means
 * rewriting this file and nothing else.
 *
 * Everything is async even though a JSON import is synchronous: otherwise the
 * switch would touch every caller instead of this one file.
 *
 * WARNING: JSON imports are typed at compile time (`resolveJsonModule`), so an
 * invalid shape breaks the build. That guarantee disappears the moment the
 * source becomes a `fetch`: validation will then belong here, and nowhere else.
 */
/* Lists edited from the CMS are wrapped in a root object: Decap and Sveltia
   cannot edit a top-level array. */
import type {
  Guide,
  Home,
  BudgetRow,
  Comparison,
  Envie,
  Faq,
  LegsFile,
  ExperiencesFile,
  PhotoMeta,
  Place,
  Region,
  Review,
  SeasonRow,
  Site,
  Step,
  Story,
  Trip,
  Article,
} from "./types";

import siteJson from "@/content/site.json";
import homeJson from "@/content/home.json";
import placesJson from "@/content/places.json";
import legsJson from "@/content/legs.json";
import experiencesJson from "@/content/experiences.json";
import photosJson from "@/content/photos.json";
import regionsJson from "@/content/regions.json";
import enviesJson from "@/content/envies.json";
import processJson from "@/content/process.json";
import comparisonJson from "@/content/comparison.json";
import seasonsJson from "@/content/seasons.json";
import budgetJson from "@/content/budget.json";
import faqJson from "@/content/faq.json";
import reviewsJson from "@/content/reviews.json";
import storyJson from "@/content/story.json";
import carnetJson from "@/content/carnet.json";

import gQuandPartirAuVietnam from "@/content/guides/quand-partir-au-vietnam.json";
import gBudgetVoyageVietnam from "@/content/guides/budget-voyage-vietnam.json";
import gVisaVietnam from "@/content/guides/visa-vietnam.json";
import gNordOuSudVietnam from "@/content/guides/nord-ou-sud-vietnam.json";
import gItineraireVietnam from "@/content/guides/itineraire-vietnam.json";
import gQueFaireAuVietnam from "@/content/guides/que-faire-au-vietnam.json";
import gAgenceDeVoyageVietnam from "@/content/guides/agence-de-voyage-vietnam.json";
import gHalongOuLanHa from "@/content/guides/halong-ou-lan-ha.json";
import gAgenceLocaleOuTourOperateur from "@/content/guides/agence-locale-ou-tour-operateur.json";
import gVietnamOuThailande from "@/content/guides/vietnam-ou-thailande.json";
import gVietnamCuisine from "@/content/guides/vietnam-cuisine.json";
import gCarteVietnam from "@/content/guides/carte-vietnam.json";
import gTrekVietnam from "@/content/guides/trek-vietnam.json";
import gVoyageVietnamFamille from "@/content/guides/voyage-vietnam-famille.json";
import gVietnamHorsSentiers from "@/content/guides/vietnam-hors-sentiers.json";
import gVoyageLuxeVietnam from "@/content/guides/voyage-luxe-vietnam.json";
import gTetVietnam from "@/content/guides/tet-vietnam.json";
import gCircuitVietnam from "@/content/guides/circuit-vietnam.json";
import gVoyageNocesVietnam from "@/content/guides/voyage-noces-vietnam.json";
import gCircuitNord from "@/content/guides/circuit-nord-vietnam.json";
import gCircuitCambodge from "@/content/guides/circuit-vietnam-cambodge.json";
import gCircuitPrive from "@/content/guides/circuit-prive-vietnam.json";
import gCircuitVietnam10Jours from "@/content/guides/circuit-vietnam-10-jours.json";
import gCircuitVietnam15Jours from "@/content/guides/circuit-vietnam-15-jours.json";
import gCircuitVietnam3Semaines from "@/content/guides/circuit-vietnam-3-semaines.json";
import gRizieresVietnam from "@/content/guides/rizieres-vietnam.json";
import aVietnamCambodge from "@/content/blog/vietnam-cambodge-combiner.json";
import aFevrierAvril from "@/content/blog/vietnam-fevrier-mars-avril-2027.json";
import aMots from "@/content/blog/mots-vietnamiens-voyage.json";
import aRapporter from "@/content/blog/rapporter-du-vietnam.json";
import aVolsInt from "@/content/blog/vols-interieurs-vietnam.json";
import aGrab from "@/content/blog/grab-taxi-vietnam.json";
import aPlages from "@/content/blog/plages-vietnam-extension-balneaire.json";
import aToutCompris from "@/content/blog/vietnam-tout-compris.json";
import aOuAilleurs from "@/content/blog/vietnam-ou-autre-destination-asie.json";
import aVelo from "@/content/blog/vietnam-a-velo.json";
import aSemaine from "@/content/blog/une-semaine-au-vietnam.json";
import aSecurite from "@/content/blog/securite-vietnam.json";
import aBoissons from "@/content/blog/boissons-vietnam.json";
import aHeritageFr from "@/content/blog/heritage-francais-vietnam.json";
import aReserverAvance from "@/content/blog/reserver-a-l-avance-vietnam.json";
import aNuitsParEtape from "@/content/blog/combien-de-nuits-par-etape.json";
import aValise from "@/content/blog/valise-vietnam-quoi-emporter.json";
import aCodesCulturels from "@/content/blog/codes-culturels-vietnam.json";
import aTempsTrajet from "@/content/blog/temps-trajet-vietnam.json";
import aNordQuandPartir from "@/content/blog/quand-partir-nord-vietnam.json";
import aMarchesAteliers from "@/content/blog/marches-ateliers-cuisine-vietnam.json";
import aVoyagerSeul from "@/content/blog/voyager-seul-vietnam.json";
import aApresSoixante from "@/content/blog/vietnam-apres-soixante-ans.json";
import aMichelin from "@/content/blog/guide-michelin-vietnam.json";
import aCafe from "@/content/blog/cafe-vietnamien-ca-phe-muoi.json";
import aItineraireCharge from "@/content/blog/itineraire-vietnam-trop-charge.json";
import aTrainNuitAvion from "@/content/blog/train-nuit-ou-avion-vietnam.json";
import aArgentVietnam from "@/content/blog/argent-vietnam.json";
import aGuideVietnam from "@/content/blog/guide-vietnam.json";
import aSanteVietnam from "@/content/blog/sante-vietnam.json";
import aAssuranceVietnam from "@/content/blog/assurance-vietnam.json";
import aInternetVietnam from "@/content/blog/internet-vietnam.json";
import aNuitJonque from "@/content/blog/nuit-jonque-baie.json";
import aHanoi from "@/content/blog/hanoi-trois-jours.json";
import aHue from "@/content/blog/hue-cite-imperiale.json";
import aFetesDaNang from "@/content/blog/fetes-da-nang.json";
import aPhuQuocApec from "@/content/blog/phu-quoc-apec-2027.json";
import aQuyNhon from "@/content/blog/quy-nhon.json";
import aSurMesure from "@/content/blog/voyage-sur-mesure-ou-circuit-organise.json";
import aLuxeNord from "@/content/blog/luxe-vietnam-etapes-sans-cinq-etoiles.json";
import aSonDoong from "@/content/blog/son-doong-visiter.json";
import aDrone from "@/content/blog/drone-vietnam-regles.json";
import aVegan from "@/content/blog/vegetarien-vegan-vietnam.json";
import aHoaLo from "@/content/blog/prison-hoa-lo-hanoi.json";
import aTrungThu from "@/content/blog/tet-trung-thu.json";
import aHoiAnAchats from "@/content/blog/que-rapporter-de-hoi-an.json";
import aPrise from "@/content/blog/prise-electrique-vietnam.json";
import a2027 from "@/content/blog/voyage-vietnam-2027-ce-qui-change.json";
import aLongThanh from "@/content/blog/long-thanh-aeroport-saigon-2027.json";
import aDates2027 from "@/content/blog/dates-voyage-vietnam-2027.json";
import aMetro from "@/content/blog/metro-hanoi-saigon-voyageur.json";
import aHaGiangSansMoto from "@/content/blog/ha-giang-sans-moto.json";
import aEco from "@/content/blog/voyage-vietnam-eco-responsable.json";
import aLaosCambodge from "@/content/blog/laos-ou-cambodge-avec-le-vietnam.json";
import aMekongFoules from "@/content/blog/mekong-sans-les-foules.json";
import aChezHabitant from "@/content/blog/nuit-chez-l-habitant-vietnam.json";
import aPuLuong from "@/content/blog/pu-luong-montagne-quatre-heures-hanoi.json";
import aProvinces from "@/content/blog/provinces-vietnam-fusion.json";
import aVols from "@/content/blog/vols-paris-vietnam.json";
import aBus from "@/content/blog/bus-de-nuit-vietnam.json";
import aPermis from "@/content/blog/permis-scooter-vietnam.json";
import aMontagne from "@/content/blog/sapa-ha-giang-ou-pu-luong.json";
import aDienBien from "@/content/blog/dien-bien-phu-visite.json";
import aPasseport from "@/content/blog/passeport-perdu-vietnam.json";
import aMorsure from "@/content/blog/morsure-chien-singe-vietnam.json";
import aLogement from "@/content/blog/airbnb-faux-hotels-vietnam.json";
import aDecu from "@/content/blog/decu-par-le-vietnam.json";
import aAout from "@/content/blog/vietnam-en-aout.json";
import aPollution from "@/content/blog/pollution-hanoi.json";
import aRegles from "@/content/blog/vapoteuse-batterie-medicaments-vietnam.json";
import aCodeSms from "@/content/blog/code-sms-banque-vietnam.json";
import nordSud from "@/content/itineraries/vietnam-du-nord-au-sud.json";
import montagnes from "@/content/itineraries/montagnes-et-baies-du-nord.json";
import famille from "@/content/itineraries/vietnam-en-famille.json";
import cambodge from "@/content/itineraries/vietnam-et-cambodge.json";
import horsSentiers from "@/content/itineraries/vietnam-authentique-hors-sentiers.json";
import signature from "@/content/itineraries/vietnam-collection-signature.json";

/**
 * Default display order. A CMS would provide this ordering; until then it is
 * explicit here rather than dependent on import order.
 */
const TRIPS = [nordSud, montagnes, famille, cambodge, horsSentiers, signature] as Trip[];

/* Guide pages: one entry per page, the same shape for all of them. */
const GUIDES: Guide[] = [gQuandPartirAuVietnam, gBudgetVoyageVietnam, gVisaVietnam, gNordOuSudVietnam, gItineraireVietnam, gQueFaireAuVietnam, gAgenceDeVoyageVietnam, gHalongOuLanHa, gAgenceLocaleOuTourOperateur, gVietnamOuThailande, gVietnamCuisine, gCarteVietnam, gTrekVietnam, gVoyageVietnamFamille, gVietnamHorsSentiers, gVoyageLuxeVietnam, gTetVietnam, gCircuitVietnam, gVoyageNocesVietnam, gCircuitVietnam10Jours, gCircuitVietnam15Jours, gCircuitVietnam3Semaines, gCircuitNord, gCircuitPrive, gCircuitCambodge, gRizieresVietnam];

/* Articles, newest first: the index shows them in that order and the sitemap
   reads their real modification date. */
const ARTICLES: Article[] = [
  aBus,
  aPermis,
  aMontagne,
  aDienBien,
  aPasseport,
  aMorsure,
  aLogement,
  aDecu,
  aAout,
  aPollution,
  aRegles,
  aCodeSms,
  aFevrierAvril,
  aMots,
  aRapporter,
  aVolsInt,
  aGrab,
  aPlages,
  aToutCompris,
  aOuAilleurs,
  aVelo,
  aSemaine,
  aSecurite,
  aBoissons,
  aHeritageFr,
  aReserverAvance,
  aNuitsParEtape,
  aValise,
  aCodesCulturels,
  aVoyagerSeul,
  aApresSoixante,
  aMichelin,
  aCafe,
  aSonDoong,
  aDrone,
  aVegan,
  aHoaLo,
  aTrungThu,
  aHoiAnAchats,
  aPrise,
  a2027,
  aLongThanh,
  aDates2027,
  aMetro,
  aHaGiangSansMoto,
  aEco,
  aLaosCambodge,
  aMekongFoules,
  aChezHabitant,
  aPuLuong,
  aLuxeNord,
  aSurMesure,
  aQuyNhon,
  aProvinces,
  aVols,
  aPhuQuocApec,
  aFetesDaNang,
  aMarchesAteliers,
  aNordQuandPartir,
  aTempsTrajet,
  aItineraireCharge,
  aTrainNuitAvion,
  aHue,
  aHanoi,
  aNuitJonque,
  aInternetVietnam,
  aAssuranceVietnam,
  aSanteVietnam,
  aGuideVietnam,
  aArgentVietnam,
  aVietnamCambodge,
];

export const source = {
  site: async (): Promise<Site> => siteJson,
  places: async (): Promise<Place[]> => placesJson,
  photos: async (): Promise<Record<string, PhotoMeta>> => photosJson,
  trips: async (): Promise<Trip[]> => TRIPS,
  regions: async (): Promise<Region[]> => regionsJson.regions,
  envies: async (): Promise<Envie[]> => enviesJson.envies,
  process: async (): Promise<Step[]> => processJson,
  comparison: async (): Promise<Comparison> => comparisonJson,
  seasons: async (): Promise<SeasonRow[]> => seasonsJson,
  // `journee`'s literal union is only recovered through a cast: the JSON
  // import widens a mix of string values across the array to `string`, same
  // as `TRIPS` needs `as Trip[]` for `FactKey` above.
  legs: async (): Promise<LegsFile> => legsJson as LegsFile,
  experiences: async (): Promise<ExperiencesFile> =>
    experiencesJson as unknown as ExperiencesFile,
  budget: async (): Promise<BudgetRow[]> => budgetJson,
  faq: async (): Promise<Faq[]> => faqJson.faq,
  guides: async (): Promise<Guide[]> => GUIDES,
  articles: async (): Promise<Article[]> => ARTICLES,
  home: async (): Promise<Home> => homeJson,
  reviews: async (): Promise<Review[]> => reviewsJson.reviews,
  story: async (): Promise<Story> => storyJson,
  carnet: async (): Promise<string[]> => carnetJson,
};
