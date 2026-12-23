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
 * Page d'intention pour « circuit Vietnam 3 semaines » / « 21 jours ».
 *
 * Trois semaines sont la seule durée qui permette un vrai choix en plus de la
 * traversée Nord–Sud : le Grand Nord, une fin de séjour balnéaire, ou le
 * Cambodge jusqu'à Angkor. Le circuit de référence (18 jours, Vietnam et
 * Cambodge) vient de content/itineraries/vietnam-et-cambodge.json.
 */

const REFERENCE = "vietnam-et-cambodge";

const ARCHITECTURES = [
  {
    formule: "Vietnam intégral (21 jours)",
    ajoute: "Le Grand Nord (Ha Giang ou Pu Luong) ou 3–4 nuits de plage en fin de séjour",
    structure: "Nord et montagnes (8 nuits), Centre impérial et Hoi An (5), Saïgon et Mékong (4), île ou côte (3)",
    atout: "Un seul pays, zéro formalité de frontière, rythme plus posé",
  },
  {
    formule: "Vietnam et Cambodge (18 à 21 jours)",
    ajoute: "La remontée du Mékong depuis Chau Doc, Phnom Penh et trois nuits à Siem Reap pour Angkor",
    structure: "Hanoï et Lan Ha (4 nuits), train de nuit, Hué et Hoi An (3–4), Saïgon et Mékong (4–5), Cambodge (5)",
    atout: "Deux civilisations reliées par le fleuve, retour depuis Siem Reap sans repasser par le Vietnam",
  },
];

const TRANCHES = [
  {
    jours: "1–2",
    etape: "Hanoï",
    quoi: "Les 36 rues corporatives, le temple de la Littérature et le musée d'Ethnographie pour prendre pied dans le pays.",
  },
  {
    jours: "3–4",
    etape: "Baie de Lan Ha, puis train de nuit",
    quoi: "Embarquement à Got, kayak et nuit au mouillage entre les pitons calcaires, puis cabine climatisée vers Hué.",
  },
  {
    jours: "5",
    etape: "Hué",
    quoi: "La citadelle et la Cité pourpre interdite, puis les tombeaux de Tu Duc et de Khai Dinh le long de la rivière des Parfums.",
  },
  {
    jours: "6–8",
    etape: "Col des Nuages, My Son et Hoi An",
    quoi: "Passage du col des Nuages, sanctuaire cham de My Son, vieille ville à pied et une journée libre à vélo ou à la plage.",
  },
  {
    jours: "9–10",
    etape: "Hô Chi Minh-Ville et Cu Chi",
    quoi: "Vol Da Nang–Saïgon d'une heure vingt, tunnels de Cu Chi le matin, poste centrale et musée des Vestiges de guerre.",
  },
  {
    jours: "11–12",
    etape: "Delta du Mékong et Chau Doc",
    quoi: "Navigation par Vinh Long, marché flottant de Cai Rang à 5 h 30, puis route vers Chau Doc et le mont Sam à la frontière.",
  },
  {
    jours: "13–14",
    etape: "Bateau vers Phnom Penh",
    quoi: "Cinq heures de bateau rapide sur le Mékong, formalités fluviales, Palais royal, pagode d'Argent et Tuol Sleng au choix.",
  },
  {
    jours: "15–18",
    etape: "Siem Reap et les temples d'Angkor",
    quoi: "Arrêt à Sambor Prei Kuk, puis deux journées sur Angkor : Angkor Vat à l'aube, Bayon, Ta Prohm et Banteay Srei avant le départ.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const g = await getGuide("circuit-vietnam-3-semaines");
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: "/circuit-vietnam-3-semaines" },
    openGraph: {
      type: "article",
      title: g.ogTitle,
      description: g.ogDescription,
      images: [{ url: `/photos/og/${g.photo}.jpg`, width: 1200, height: 630, alt: g.photoAlt }],
    },
  };
}

export default async function CircuitTroisSemaines() {
  const guide = await getGuide("circuit-vietnam-3-semaines");
  const [site, trips] = await Promise.all([getSite(), getTrips()]);

  const trip = trips.find((t) => t.slug === REFERENCE);
  if (!trip) notFound();

  const nordSud = trips.find((t) => t.slug === "vietnam-du-nord-au-sud");
  const dix = trips.find((t) => t.slug === "montagnes-et-baies-du-nord");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      articleNode(guide, site),
      {
        "@type": "FAQPage",
        "@id": `${site.url}/circuit-vietnam-3-semaines/#faq`,
        mainEntity: guide.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      breadcrumb(site.url, [
        { name: "Accueil" },
        { name: "Circuits", path: TRIP_BASE },
        { name: "3 semaines", path: "/circuit-vietnam-3-semaines" },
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
                { label: "3 semaines" },
              ]}
            />
            <h1 className="d1">Circuit Vietnam 3 semaines&nbsp;: ce que vingt-et-un jours permettent enfin</h1>
            <p className="lede">
              <b>Trois semaines — dix-huit à vingt-et-un jours sur place — est
              la durée où l&apos;on cesse de sacrifier une région à une autre.</b>{" "}
              Les cinq à six nuits gagnées par rapport à quinze jours ne servent
              pas à empiler des villes&nbsp;: elles achètent un vrai choix en
              plus — les montagnes du Grand Nord, trois nuits de plage en fin de
              parcours, ou la descente du Mékong jusqu&apos;à Angkor. Un seul
              des trois, pas les trois à la fois.
            </p>
            <GuideMeta guide={guide} />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <h2 className="d2">Deux architectures qui tiennent en trois semaines</h2>
            <DataTable
              caption="Deux manières éprouvées d'employer 18 à 21 jours sur place, sans transformer la troisième semaine en course."
              columns={["Formule", "Ce que la 3ᵉ semaine ajoute", "Répartition des nuits", "L'avantage concret"]}
              rows={ARCHITECTURES.map((a) => [
                <b key="f">{a.formule}</b>,
                a.ajoute,
                a.structure,
                a.atout,
              ])}
            />

            <h2 className="d2">Le parcours de référence en un coup d&apos;œil</h2>
            <p>
              Le circuit de référence pour trois semaines est <b>{trip.name}</b>{" "}
              ({trip.code})&nbsp;:
              {` ${trip.days} jours, ${trip.days - 1} nuits, niveau ${trip.niveau.toLowerCase()}, ${trip.confort.toLowerCase()}.`}{" "}
              Pour l&apos;étendre à 21 jours pleins, on ajoute le plus souvent
              Ninh Binh après Hanoï et une nuit supplémentaire à Hoi An ou dans
              le delta du Mékong.
            </p>
            <DataTable
              caption="Structure du circuit Vietnam–Cambodge de 18 jours (extensible à 21 jours). Les étapes et les nuits suivent le programme réel."
              columns={["Jours", "Étape", "Le moment à retenir"]}
              rows={TRANCHES.map((t) => [
                <b key="j">{t.jours}</b>,
                t.etape,
                t.quoi,
              ])}
              note={
                <>
                  Nuits&nbsp;: {trip.nights.length} étapes d&apos;hébergement,
                  dont une en jonque en baie de Lan Ha, une en cabine de train
                  et cinq nuits au Cambodge.{" "}
                  <a className="lnk" href={tripUrl(trip.slug)}>
                    Le programme jour par jour
                  </a>
                </>
              }
            />
          </div>
        </section>

        <section className="sec sec--sand">
          <div className="wrap wrap--wide">
            <div className="parcours">
              <figure className="parcours__photo">
                <Photo id="angkor" role="half" />
              </figure>
              <div className="parcours__txt">
                <h2 className="d2">Que faire de la troisième semaine&nbsp;?</h2>
                <p>
                  <b>Option 1&nbsp;: ajouter Angkor par le Mékong.</b> C&apos;est
                  la prolongation la plus fluide géographiquement&nbsp;: à Chau
                  Doc, la frontière fluviale remplace un vol, et trois nuits à
                  Siem Reap donnent une vraie fin de voyage.{" "}
                  <a className="lnk" href="/circuit-vietnam-cambodge/">
                    Le circuit Vietnam et Cambodge, de 12 à 21 jours
                  </a>
                </p>
                <p>
                  <b>Option 2&nbsp;: monter dans le Grand Nord ou finir sur une
                  plage.</b> Sur 21 jours 100 % Vietnam, vous pouvez adjoindre
                  Ha Giang ou Pu Luong au Nord, ou garder trois nuits de côte
                  entre Hoi An et Saïgon.{" "}
                  <a className="lnk" href="/blog/quy-nhon/">
                    Quy Nhon, la pause balnéaire calme du Centre
                  </a>
                </p>
                <p>
                  <b>Si vous disposez de moins de dix-huit jours&nbsp;:</b>{" "}
                  {nordSud && (
                    <>
                      mieux vaut rester sur un seul pays avec «&nbsp;
                      {nordSud.name}&nbsp;» ({nordSud.days} jours, dès{" "}
                      {euro(nordSud.priceFrom)}) —{" "}
                      <a className="lnk" href="/circuit-vietnam-15-jours/">
                        voir le format 15 jours
                      </a>
                    </>
                  )}
                  {dix && (
                    <>
                      {" "}
                      ou, si vos congés sont courts, approfondir une moitié du
                      pays —{" "}
                      <a className="lnk" href="/circuit-vietnam-10-jours/">
                        voir le format 10 jours
                      </a>
                      .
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
              lede="Base deux voyageurs en chambre double pour les 18 jours du circuit de référence, hors vols internationaux. Le devis final s'ajuste à la durée exacte (18 à 21 jours) et à la gamme d'hébergement."
            />
            <p>
              Le prix du circuit de référence comprend les hébergements nommés
              au Vietnam et au Cambodge, les petits-déjeuners et les repas
              prévus au programme, les guides francophones diplômés, les
              transferts privés, <b>le vol intérieur Da Nang–Saïgon</b>, la
              cabine du train de nuit Hanoï–Hué, la jonque en baie de Lan Ha,{" "}
              <b>le bateau rapide Chau Doc–Phnom Penh</b> et le pass trois jours
              pour Angkor.
            </p>
            <p>
              À titre de repère, pour un séjour de <b>vingt-et-un jours</b> hors
              vols internationaux&nbsp;: <b>1 750 à 2 500 €</b> par personne en
              gamme charme, <b>1 150 à 1 550 €</b> en gamme confort. La
              troisième semaine coûte moins cher par jour que la première&nbsp;:
              les longs déplacements et vols internes sont déjà amortis.
            </p>
            <p className="note">
              Le détail poste par poste est publié sur la page budget, et
              l&apos;arbitrage entre Laos et Cambodge fait l&apos;objet d&apos;un
              article dédié.{" "}
              <a className="lnk" href="/budget-voyage-vietnam/">
                Budget voyage au Vietnam
              </a>{" "}
              ·{" "}
              <a className="lnk" href="/blog/laos-ou-cambodge-avec-le-vietnam/">
                Laos ou Cambodge avec le Vietnam
              </a>
            </p>
          </div>
        </section>

        <section className="sec sec--sand">
          <div className="wrap">
            <h2 className="d2">Quand partir pour un circuit de trois semaines</h2>
            <p>
              Pour le combiné Vietnam–Cambodge, la fenêtre idéale va de{" "}
              <b>{trip.saison.toLowerCase()}</b>&nbsp;: le Sud du Vietnam, le
              delta du Mékong et Angkor sont alors en saison sèche, et les
              températures à Siem Reap restent supportables pour marcher entre
              les temples.
            </p>
            <p>
              Pour un parcours de vingt-et-un jours <b>100 % Vietnam</b> du
              Grand Nord jusqu&apos;au Sud, <b>mars et avril</b> forment le
              meilleur créneau de l&apos;année&nbsp;: les trois régions sont au
              sec en même temps, et les cols du Nord sortent du brouillard
              d&apos;hiver. En octobre, évitez simplement le Centre en
              privilégiant le Nord et le Sud.
            </p>
            <p className="note">
              <a className="lnk" href="/quand-partir-au-vietnam/">
                Le calendrier mois par mois, région par région
              </a>
            </p>
          </div>
        </section>

        <section className="sec" id="faq">
          <div className="wrap">
            <SectionHead
              kicker="Questions fréquentes"
              title="Ce qu'on nous demande sur les trois semaines"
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
              title="Si trois semaines ne tombent pas juste"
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
