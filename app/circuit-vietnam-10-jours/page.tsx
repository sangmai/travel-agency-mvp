import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header, MobileBar } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DataTable } from "@/components/DataTable";
import { Photo } from "@/components/Photo";
import { QuoteForm } from "@/components/QuoteForm";
import { Fil, JsonLd, PriceFrom, SectionHead } from "@/components/ui";
import { GuideMeta, articleNode } from "@/components/GuideMeta";
import { breadcrumb } from "@/components/JsonLd";
import { getGuide, getSite, getTrips, tripUrl, TRIP_BASE, lien } from "@/lib/content";
import { euro } from "@/lib/format";

/**
 * Page d'intention pour « circuit Vietnam 10 jours ».
 *
 * Même principe que /circuit-vietnam-15-jours : les valeurs (prix, durée,
 * étapes) viennent du circuit de référence dans content/itineraries/. Cette
 * page répond à ce qui se décide avant d'ouvrir la fiche : quelle moitié du
 * pays retenir en neuf nuits, combien cela coûte, et quelle variante colle au
 * mois de départ.
 */

const REFERENCE = "montagnes-et-baies-du-nord";

const TRANCHES = [
  {
    jours: "1–2",
    etape: "Hanoï",
    quoi: "Les 36 rues corporatives à pied, le musée d'Ethnographie pour lire la suite du voyage, première soirée autour du lac Hoan Kiem.",
  },
  {
    jours: "3",
    etape: "Ninh Binh",
    quoi: "Deux heures de barque à rames sous les grottes immergées de Trang An, puis les 500 marches de Hang Mua en fin de journée.",
  },
  {
    jours: "4",
    etape: "Baie de Lan Ha",
    quoi: "Embarquement à Got plutôt qu'à Tuan Chau : même décor karstique qu'Halong, quatre fois moins de bateaux, nuit au mouillage.",
  },
  {
    jours: "5–6",
    etape: "Pu Luong",
    quoi: "Deux nuits en écolodge au-dessus des terrasses, et une journée de marche de 12 km entre les hameaux thaï de Kho Muong, Hieu et Don.",
  },
  {
    jours: "7",
    etape: "Mai Chau",
    quoi: "Douze kilomètres à vélo à plat entre les villages de Lac et Pom Coong, puis dîner et nuit sur pilotis chez une famille thaï blanche.",
  },
  {
    jours: "8–10",
    etape: "Retour à Hanoï, journée libre et départ",
    quoi: "Une vraie journée sans programme — quartier français, café aux œufs ou marchés — avant le transfert à Noi Bai.",
  },
];

const VARIANTES = [
  {
    parcours: "Le Nord en profondeur",
    etapes: "Hanoï (4 nuits), Ninh Binh (1), Lan Ha (1), Pu Luong (2), Mai Chau (1)",
    transports: "0 vol · routes de 2 h à 5 h 30",
    mois: "Mars–mai, sept.–nov.",
  },
  {
    parcours: "Nord et Centre",
    etapes: "Hanoï (2), Lan Ha (1), train de nuit (1), Hué (2), Hoi An (3)",
    transports: "1 train de nuit · 0 vol",
    mois: "Février à mai",
  },
  {
    parcours: "Centre et Sud",
    etapes: "Hoi An (3), vol Da Nang–Saïgon, Saïgon (2), delta du Mékong (3), Saïgon (1)",
    transports: "1 vol intérieur (1 h 20)",
    mois: "Janvier à avril",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const g = await getGuide("circuit-vietnam-10-jours");
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: "/circuit-vietnam-10-jours" },
    openGraph: {
      type: "article",
      title: g.ogTitle,
      description: g.ogDescription,
      images: [{ url: `/photos/og/${g.photo}.jpg`, width: 1200, height: 630, alt: g.photoAlt }],
    },
  };
}

export default async function CircuitDixJours() {
  const guide = await getGuide("circuit-vietnam-10-jours");
  const [site, trips] = await Promise.all([getSite(), getTrips()]);

  const trip = trips.find((t) => t.slug === REFERENCE);
  if (!trip) notFound();

  const quinze = trips.find((t) => t.slug === "vietnam-du-nord-au-sud");
  const troisSemaines = trips.find((t) => t.slug === "vietnam-et-cambodge");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      articleNode(guide, site),
      {
        "@type": "FAQPage",
        "@id": `${site.url}/circuit-vietnam-10-jours/#faq`,
        mainEntity: guide.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      breadcrumb(site.url, [
        { name: "Accueil" },
        { name: "Circuits", path: TRIP_BASE },
        { name: "10 jours", path: "/circuit-vietnam-10-jours" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Header devis="#devis" />

      <main id="contenu">
        <section className="sec sec--sand">
          <div className="wrap">
            <Fil
              items={[
                { label: "Accueil", href: "/" },
                { label: "Circuits", href: TRIP_BASE },
                { label: "10 jours" },
              ]}
            />
            <h1 className="d1">Circuit Vietnam 10 jours&nbsp;: choisir une moitié du pays pour la voir vraiment</h1>
            <p className="lede">
              <b>Dix jours font neuf nuits sur place&nbsp;: assez pour une région
              en profondeur, trop peu pour les trois.</b> Vouloir traverser les
              1 650 kilomètres du Nord au Sud dans ce délai coûte deux vols
              intérieurs et réduit chaque ville à une nuit. En concentrant le
              parcours sur le Nord — ou sur le duo Nord et Centre — on supprime
              les journées perdues en transit et l&apos;on garde une journée
              libre à la fin.
            </p>
            <GuideMeta guide={guide} />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <h2 className="d2">L&apos;itinéraire de référence en un coup d&apos;œil</h2>
            <p>
              Le circuit de référence est <b>{trip.name}</b> ({trip.code})&nbsp;:
              {` ${trip.days} jours, ${trip.days - 1} nuits, niveau ${trip.niveau.toLowerCase()}, ${trip.confort.toLowerCase()}.`}{" "}
              Aucun vol intérieur&nbsp;: tout se fait par la route, la barque et
              la jonque. Le programme jour par jour, avec les distances exactes
              et les hébergements nommés, est sur la fiche du circuit.
            </p>
            <DataTable
              caption="Structure du circuit Nord de dix jours. Les étapes et les nuits sont celles du programme réel ; l'ordre s'ajuste à vos horaires de vol."
              columns={["Jours", "Étape", "Le moment à retenir"]}
              rows={TRANCHES.map((t) => [
                <b key="j">{t.jours}</b>,
                t.etape,
                t.quoi,
              ])}
              note={
                <>
                  Nuits&nbsp;: {trip.nights.length} étapes d&apos;hébergement,
                  dont une en jonque en baie de Lan Ha, deux en écolodge à Pu
                  Luong et une chez l&apos;habitant à Mai Chau.{" "}
                  <a className="lnk" href={tripUrl(trip.slug)}>
                    Le programme jour par jour
                  </a>
                </>
              }
            />
          </div>
        </section>

        <section className="sec sec--sand">
          <div className="wrap">
            <h2 className="d2">Trois façons honnêtes d&apos;employer dix jours</h2>
            <p>
              <b>Selon le mois où vous partez, le Nord seul n&apos;est pas
              toujours la meilleure réponse.</b> Voici les trois variantes qui
              tiennent réellement dans neuf nuits sans dépasser cinq étapes.
            </p>
            <DataTable
              caption="Trois architectures de 10 jours (9 nuits), sans courir. Au-delà de cinq étapes, la valise prend le pas sur les visites."
              columns={["Parcours", "Étapes (9 nuits)", "Transports longs", "Meilleurs mois"]}
              rows={VARIANTES.map((v) => [
                <b key="p">{v.parcours}</b>,
                v.etapes,
                v.transports,
                v.mois,
              ])}
              note={
                <>
                  Vous hésitez encore sur ce qui rentre dans vos dates&nbsp;?{" "}
                  <a className="lnk" href="/blog/itineraire-vietnam-trop-charge/">
                    Comment savoir si un itinéraire est trop chargé
                  </a>
                </>
              }
            />
          </div>

          <div className="wrap wrap--wide">
            <div className="parcours">
              <figure className="parcours__photo">
                <Photo id="rizieres" role="half" />
              </figure>
              <div className="parcours__txt">
                <h2 className="d2">Pourquoi dix jours — et quand passer à quinze ou vingt-et-un</h2>
                <p>
                  <b>En dix jours, vous gagnez sur le rythme ce que vous
                  abandonnez sur la carte.</b> Pas d&apos;aéroport intérieur
                  dans le Nord, des trajets courts, et des vallées comme Pu
                  Luong ou Mai Chau que les traversées rapides sont obligées de
                  sauter.
                </p>
                <p>
                  <b>En quinze jours, la traversée complète devient tenable.</b>{" "}
                  {quinze && (
                    <>
                      «&nbsp;{quinze.name}&nbsp;» ({quinze.days} jours, à partir
                      de {euro(quinze.priceFrom)}) relie Hanoï au delta du
                      Mékong grâce à une nuit de train et un vol intérieur.{" "}
                      <a className="lnk" href="/circuit-vietnam-15-jours/">
                        Voir le circuit Vietnam 15 jours
                      </a>
                    </>
                  )}
                </p>
                <p>
                  <b>En trois semaines, le pays se complète ou se combine.</b>{" "}
                  {troisSemaines && (
                    <>
                      «&nbsp;{troisSemaines.name}&nbsp;» ({troisSemaines.days}{" "}
                      jours, à partir de {euro(troisSemaines.priceFrom)}) ajoute
                      le Mékong fluvial jusqu&apos;à Angkor, ou permet de garder
                      le Grand Nord et une fin de séjour en bord de mer.{" "}
                      <a className="lnk" href="/circuit-vietnam-3-semaines/">
                        Voir le circuit Vietnam 3 semaines
                      </a>
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <SectionHead
              kicker="Le prix"
              title={`À partir de ${euro(trip.priceFrom)} par personne`}
              lede="Base deux voyageurs en chambre double, hors vols internationaux. Le devis ferme dépend de vos dates, de la gamme d'hébergement et de la variante retenue."
            />
            <p>
              Le prix comprend l&apos;hébergement en chambre double dans les
              établissements nommés, les petits-déjeuners et les repas indiqués
              jour par jour, un guide francophone diplômé à chaque étape, les
              transferts en véhicule privé climatisé avec chauffeur, les droits
              d&apos;entrée, <b>la nuit en jonque en baie de Lan Ha en pension
              complète</b>, les barques à Trang An, les vélos et la nuit chez
              l&apos;habitant à Mai Chau.
            </p>
            <p>
              À titre de repère, pour un circuit privé de dix jours hors vols
              internationaux&nbsp;: <b>800 à 1 200 €</b> par personne en gamme
              charme, <b>550 à 750 €</b> en gamme confort. Les vols
              Paris–Hanoï ajoutent 600 à 950 € selon la saison.
            </p>
            <p className="note">
              Le détail poste par poste — hébergement, guide, chauffeur, repas,
              vols et activités — est détaillé sur notre page budget.{" "}
              <a className="lnk" href="/budget-voyage-vietnam/">
                Ce que coûte vraiment un voyage au Vietnam
              </a>
            </p>
          </div>
        </section>

        <section className="sec sec--sand">
          <div className="wrap">
            <h2 className="d2">Quand partir pour un circuit de dix jours</h2>
            <p>
              <b>C&apos;est le grand avantage des dix jours&nbsp;: parce que le
              séjour ne couvre qu&apos;une moitié du pays, presque tous les mois
              de l&apos;année fonctionnent.</b> Là où une traversée Nord–Sud
              exige les trois régions praticables en même temps, dix jours
              permettent de placer le voyage là où il fait sec.
            </p>
            <p>
              Le circuit de référence au Nord tourne au mieux de{" "}
              <b>{trip.saison.toLowerCase()}</b>&nbsp;: octobre, qui inonde
              souvent Hué et Hoi An, est au contraire l&apos;un des plus beaux
              mois entre Hanoï, Lan Ha et Pu Luong. En janvier et février, quand
              le Nord reste frais et brumeux, basculer les dix jours sur le
              Centre et le Sud règle la question.
            </p>
            <p className="note">
              <a className="lnk" href="/quand-partir-au-vietnam/">
                Le calendrier mois par mois, région par région
              </a>{" "}
              ·{" "}
              <a className="lnk" href="/nord-ou-sud-vietnam/">
                Nord ou Sud, si vous devez trancher
              </a>
            </p>
          </div>
        </section>

        <section className="sec" id="faq">
          <div className="wrap">
            <SectionHead
              kicker="Questions fréquentes"
              title="Ce qu'on nous demande sur les dix jours"
            />
            <div className="faq">
              {guide.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sec sec--jade">
          <div className="wrap wrap--wide">
            <SectionHead
              kicker="Les autres durées"
              title="Si dix jours ne tombent pas juste"
              lede="Tous nos circuits sont privés et se réaménagent : la durée affichée est un point de départ, pas un format."
            />
            <ul className="saison-liste">
              {trips.map((t) => (
                <li key={t.slug}>
                  <a href={tripUrl(t.slug)}>
                    <b>{t.name}</b>
                    <span>{t.days} jours · {t.region}</span>
                  </a>
                  <PriceFrom amount={t.priceFrom} />
                </li>
              ))}
            </ul>
            <p className="cta-row cta-row--duo">
              <a className="btn btn--amber" href={lien(TRIP_BASE)}>Comparer les six circuits</a>
              <a className="btn btn--amber" href={lien("/organiser-son-voyage-au-vietnam")}>Tester mon itinéraire</a>
            </p>
          </div>
        </section>

        <QuoteForm trip={trip} />
      </main>

      <Footer />
      <MobileBar devis="#devis" />
    </>
  );
}
