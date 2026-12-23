import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header, MobileBar } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DataTable } from "@/components/DataTable";
import { Photo } from "@/components/Photo";
import { QuoteForm } from "@/components/QuoteForm";
import { Fil, JsonLd, SectionHead } from "@/components/ui";
import { GuideMeta, articleNode } from "@/components/GuideMeta";
import { breadcrumb } from "@/components/JsonLd";
import { getGuide, getSite, getTrips, tripUrl, TRIP_BASE } from "@/lib/content";
import { euro } from "@/lib/format";

/**
 * Page d'intention pour « circuit vietnam cambodge ». L'article
 * /blog/vietnam-cambodge-combiner aide à décider si l'on combine ; celle-ci
 * s'adresse à qui l'a décidé et compare des durées. Seul le format de 18 jours
 * est un programme publié (content/itineraries/vietnam-et-cambodge.json).
 */
const DUREES = [
  ["12 jours", "Saïgon (3 nuits), Can Tho (2), Chau Doc (1)", "Phnom Penh (2), Siem Reap (3)", "Un voyage du Sud, sans Hanoï ni la baie"],
  ["15 jours", "Hanoï (3), Ninh Binh (1), Lan Ha (1), Saïgon (2), Can Tho (1), Chau Doc (1)", "Phnom Penh (2), Siem Reap (3)", "Deux semaines, en renonçant à Hué et Hoi An"],
  ["18 jours", "Hanoï (3), Lan Ha (1), train de nuit (1), Hué (1), Hoi An (2), Saïgon (2), Can Tho (1), Chau Doc (1)", "Phnom Penh (2), Siem Reap (3)", "Le Vietnam du nord au sud, puis Angkor"],
  ["21 jours", "Le parcours de 18 jours, avec Ninh Binh (1) et une nuit de plus à Hoi An", "Phnom Penh (2), Siem Reap (4)", "Un troisième jour plein à Angkor, sans presser"],
];

const PASSAGES = [
  ["Bateau Chau Doc – Phnom Penh", "environ 5 h", "Arrivée au centre de Phnom Penh. C'est l'option de notre circuit"],
  ["Vol Saïgon – Siem Reap", "environ 1 h de vol", "Le plus rapide, mais il saute le delta et Phnom Penh"],
  ["Route Saïgon – Phnom Penh", "6 à 7 h avec la frontière", "Utile si le bateau ne circule pas"],
];

export async function generateMetadata(): Promise<Metadata> {
  const g = await getGuide("circuit-vietnam-cambodge");
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: "/circuit-vietnam-cambodge" },
    openGraph: {
      type: "article",
      title: g.ogTitle,
      description: g.ogDescription,
      images: [{ url: `/photos/og/${g.photo}.jpg`, width: 1200, height: 630, alt: g.photoAlt }],
    },
  };
}

export default async function CircuitVietnamCambodge() {
  const guide = await getGuide("circuit-vietnam-cambodge");
  const [site, trips] = await Promise.all([getSite(), getTrips()]);

  const trip = trips.find((t) => t.slug === "vietnam-et-cambodge");
  if (!trip) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      articleNode(guide, site),
      {
        "@type": "FAQPage",
        "@id": `${site.url}/circuit-vietnam-cambodge/#faq`,
        mainEntity: guide.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      breadcrumb(site.url, [
        { name: "Accueil" },
        { name: "Circuits", path: TRIP_BASE },
        { name: "Vietnam et Cambodge", path: "/circuit-vietnam-cambodge" },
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
                { label: "Vietnam et Cambodge" },
              ]}
            />
            <h1 className="d1">Circuit Vietnam et Cambodge&nbsp;: de Hanoï à Angkor par le Mékong</h1>
            <p className="lede">
              <b>Comptez dix-huit jours pour voir les deux pays, quinze si vous
              laissez de côté le Centre du Vietnam.</b> Le voyage descend du nord
              au sud, passe la frontière en bateau sur le Mékong et se termine
              devant les temples d&apos;Angkor, avec un véhicule privé et un guide
              francophone à chaque étape.
            </p>
            <GuideMeta guide={guide} />
            <p className="cta-row">
              <a className="btn btn--amber" href="#devis">Demander un devis gratuit</a>
            </p>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <h2 className="d2">12, 15, 18 ou 21 jours&nbsp;: ce que chaque durée permet</h2>
            <p>
              Seul le format de {trip.days} jours est un programme publié&nbsp;;
              les autres se construisent sur devis, à partir des mêmes étapes.
            </p>
            <DataTable
              caption="Quatre durées pour un circuit Vietnam et Cambodge, nuits comprises."
              columns={["Durée", "Vietnam", "Cambodge", "Pour qui"]}
              rows={DUREES.map((d) => [<b key="d">{d[0]}</b>, d[1], d[2], d[3]])}
              note={
                <>
                  Le programme de {trip.days} jours, jour par jour&nbsp;:{" "}
                  <a className="lnk" href={tripUrl(trip.slug)}>{trip.name}</a>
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
                <h2 className="d2">Cinq nuits au Cambodge</h2>
                <p>
                  <b>Phnom Penh, deux nuits.</b> Le Palais royal et la pagode
                  d&apos;Argent, puis le musée du génocide de Tuol Sleng si vous
                  le souhaitez. La visite est éprouvante, et votre guide vous
                  laisse décider.
                </p>
                <p>
                  <b>Siem Reap, trois nuits.</b> Deux journées entières sur le
                  site&nbsp;: Angkor Vat au lever du soleil, Angkor Thom et le
                  Bayon&nbsp;; puis Ta Prohm, Banteay Srei et le coucher de
                  soleil depuis Pre Rup. Le pass de trois jours est compris.
                </p>
                <p>
                  <b>Sur la route entre les deux</b>, un arrêt à Sambor Prei
                  Kuk, dont les temples de brique sont plus anciens
                  qu&apos;Angkor.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <h2 className="d2">Passer du Vietnam au Cambodge</h2>
            <p>
              <b>Le bateau prend une journée, mais cette journée fait partie du
              voyage.</b> Vous quittez Chau Doc le matin, passez la frontière sur
              le fleuve et arrivez à Phnom Penh dans l&apos;après-midi.
            </p>
            <DataTable
              caption="Trois façons de passer d'un pays à l'autre."
              columns={["Trajet", "Durée", "À savoir"]}
              rows={PASSAGES.map((r) => [<b key="t">{r[0]}</b>, r[1], r[2]])}
            />
            <h3 className="d3" style={{ marginTop: "2rem" }}>Le visa cambodgien</h3>
            <p>
              Le Vietnam dispense les Français de visa jusqu&apos;à
              45&nbsp;jours. Le Cambodge en demande un. <b>Au poste fluvial, il se
              paie en espèces et en dollars, autour de 40&nbsp;USD</b> selon{" "}
              <a
                className="lnk"
                href="https://www.diplomatie.gouv.fr/fr/information-par-pays/cambodge/conseils-aux-voyageurs-entree-sejour"
                rel="noopener"
              >
                France Diplomatie
              </a>
              . Le passeport doit rester valable six mois après la fin de
              validité du visa&nbsp;: comptez sept mois après votre entrée au
              Cambodge. Ne prenez pas d&apos;e-visa sans nous en parler&nbsp;: il
              n&apos;est pas accepté à tous les postes.
            </p>
            <p className="note">
              <a className="lnk" href="/visa-vietnam/">Les formalités pour le Vietnam</a>
            </p>
          </div>
        </section>

        <section className="sec sec--sand">
          <div className="wrap">
            <SectionHead
              kicker="Le prix"
              title={`${trip.days} jours à partir de ${euro(trip.priceFrom)} par personne`}
              lede="Base deux voyageurs en chambre double, hors vols internationaux."
            />
            <p>
              Ce prix comprend les hôtels 3★ et 4★, les petits-déjeuners et les
              repas du programme, les guides francophones, les transferts en
              véhicule privé, le vol Da Nang–Saïgon, le train de nuit
              Hanoï–Hué, la nuit en jonque, le bateau Chau Doc–Phnom Penh et le
              pass Angkor de trois jours.
            </p>
            <p>
              Restent à votre charge les vols internationaux, l&apos;assurance,
              le visa cambodgien, les repas libres, les boissons et les
              pourboires. Pour les vols, demandez un billet «&nbsp;aller vers
              Hanoï, retour depuis Siem Reap&nbsp;»&nbsp;: il évite de repasser
              par le Vietnam.
            </p>
            <p className="note">
              <a className="lnk" href="/budget-voyage-vietnam/">Le budget poste par poste</a>{" "}
              ·{" "}
              <a className="lnk" href="/circuit-vietnam-3-semaines/">Trois semaines au Vietnam seul ou combiné</a>
            </p>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <h2 className="d2">Quand partir</h2>
            <p>
              <b>De novembre à mars.</b> Le sud du Vietnam et Angkor sont alors
              au sec. Novembre et décembre sont beaux au Nord, mais pluvieux à
              Hué et Hoi An. Janvier et février sont frais et souvent brumeux à
              Hanoï. Mars est le mois le plus équilibré. À partir d&apos;avril, la
              chaleur rend les temples pénibles en milieu de journée.
            </p>
            <p className="note">
              <a className="lnk" href="/blog/vietnam-cambodge-combiner/">
                Les saisons des deux pays, mois par mois
              </a>{" "}
              ·{" "}
              <a className="lnk" href="/blog/laos-ou-cambodge-avec-le-vietnam/">
                Laos ou Cambodge&nbsp;?
              </a>
            </p>
          </div>
        </section>

        <section className="sec sec--sand" id="faq">
          <div className="wrap">
            <SectionHead kicker="Questions fréquentes" title="Avant de combiner les deux pays" />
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

        <QuoteForm trip={trip} />
      </main>

      <Footer />
      <MobileBar devis="#devis" />
    </>
  );
}
