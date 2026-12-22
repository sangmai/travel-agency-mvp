import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header, MobileBar } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DataTable } from "@/components/DataTable";
import { QuoteForm } from "@/components/QuoteForm";
import { Fil, JsonLd, SectionHead } from "@/components/ui";
import { GuideMeta, articleNode } from "@/components/GuideMeta";
import { breadcrumb } from "@/components/JsonLd";
import { getGuide, getSite, getTrips, tripUrl, TRIP_BASE } from "@/lib/content";
import { euro } from "@/lib/format";

/**
 * Page d'intention pour « circuit nord vietnam », souvent suivi d'une durée
 * (5, 7, 8, 10, 12, 15 jours). /circuit-vietnam-10-jours compare des régions à
 * durée fixe ; celle-ci compare des durées à région fixe.
 *
 * Les heures de route viennent de content/legs.json, les prix du catalogue.
 */
const DUREES = [
  { duree: "5 jours", etapes: "Hanoï (2 nuits), Ninh Binh (1), baie de Lan Ha (1)", pour: "Une escale ou un premier aperçu" },
  { duree: "8 jours", etapes: "Hanoï (3), Ninh Binh (1), Lan Ha (1), Pu Luong (2)", pour: "Une semaine de congés, avec les rizières" },
  { duree: "10 jours", etapes: "Hanoï (4), Ninh Binh (1), Lan Ha (1), Pu Luong (2), Mai Chau (1)", pour: "Le meilleur équilibre, avec une journée libre" },
  { duree: "12 jours", etapes: "Hanoï (4), Ha Giang (1), Dong Van (1), Cao Bang (2), Ba Be (2), Lan Ha (1)", pour: "La haute montagne d'abord" },
  { duree: "15 jours", etapes: "Hanoï (4), Ha Giang (1), Dong Van (1), Cao Bang (2), Ba Be (2), Lan Ha (1), Ninh Binh (1), Pu Luong (2)", pour: "Le Nord en entier" },
];

const ROUTES_NORD = [
  ["Hanoï – Ninh Binh", "1 h 30 à 2 h", "Le trajet le plus facile de la région"],
  ["Hanoï – baie de Lan Ha", "environ 3 h 15", "Embarquement vers midi"],
  ["Hanoï – Pu Luong", "environ 4 h 30", "La dernière heure est en lacets"],
  ["Hanoï – Sapa", "5 à 6 h", "Presque tout en autoroute"],
  ["Ha Giang – Dong Van", "environ 5 h 30", "Ici, la route est la visite"],
  ["Dong Van – Cao Bang", "environ 8 h", "Une journée entière de montagne"],
];

export async function generateMetadata(): Promise<Metadata> {
  const g = await getGuide("circuit-nord-vietnam");
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: "/circuit-nord-vietnam" },
    openGraph: {
      type: "article",
      title: g.ogTitle,
      description: g.ogDescription,
      images: [{ url: `/photos/og/${g.photo}.jpg`, width: 1200, height: 630, alt: g.photoAlt }],
    },
  };
}

export default async function CircuitNord() {
  const guide = await getGuide("circuit-nord-vietnam");
  const [site, trips] = await Promise.all([getSite(), getTrips()]);

  const trip = trips.find((t) => t.slug === "montagnes-et-baies-du-nord");
  if (!trip) notFound();
  const grandNord = trips.find((t) => t.slug === "vietnam-authentique-hors-sentiers");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      articleNode(guide, site),
      {
        "@type": "FAQPage",
        "@id": `${site.url}/circuit-nord-vietnam/#faq`,
        mainEntity: guide.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      breadcrumb(site.url, [
        { name: "Accueil" },
        { name: "Circuits", path: TRIP_BASE },
        { name: "Nord Vietnam", path: "/circuit-nord-vietnam" },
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
                { label: "Nord Vietnam" },
              ]}
            />
            <h1 className="d1">Circuit au Nord du Vietnam&nbsp;: cinq durées, de 5 à 15&nbsp;jours</h1>
            <p className="lede">
              <b>Le Nord réunit Hanoï, une baie de pitons calcaires et des
              rizières de montagne sans qu&apos;un seul vol intérieur soit
              nécessaire.</b> C&apos;est la région où un voyage court a le plus
              de sens. La vraie question est la durée&nbsp;: dix jours couvrent
              l&apos;essentiel, douze ouvrent le Grand Nord.
            </p>
            <GuideMeta guide={guide} />
            <p className="cta-row">
              <a className="btn btn--amber" href="#devis">Demander un devis gratuit</a>
            </p>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <h2 className="d2">Quelle durée pour quel parcours</h2>
            <p>
              Tous ces parcours partent de Hanoï et y reviennent, en véhicule
              privé avec chauffeur. Seul celui de dix jours est un programme
              publié&nbsp;; les autres se construisent sur devis.
            </p>
            <DataTable
              caption="Cinq durées au Nord du Vietnam, nuits comprises."
              columns={["Durée", "Étapes et nuits", "Pour qui"]}
              rows={DUREES.map((d) => [<b key="d">{d.duree}</b>, d.etapes, d.pour])}
              note={
                <>
                  Le programme de dix jours, jour par jour&nbsp;:{" "}
                  <a className="lnk" href={tripUrl(trip.slug)}>{trip.name}</a>
                </>
              }
            />
          </div>
        </section>

        <section className="sec sec--sand">
          <div className="wrap">
            <h2 className="d2">Les temps de route, sans les arrondir</h2>
            <p>
              <b>C&apos;est la route, pas le nombre de sites, qui limite un
              circuit au Nord.</b> Les cartes en ligne sont souvent
              optimistes&nbsp;: voici les durées sur lesquelles nous comptons.
            </p>
            <DataTable
              caption="Trajets en véhicule privé, arrêts non compris."
              columns={["Trajet", "Durée", "À savoir"]}
              rows={ROUTES_NORD.map((r) => [<b key="t">{r[0]}</b>, r[1], r[2]])}
              note={
                <>
                  <a className="lnk" href="/blog/temps-trajet-vietnam/">
                    Tous les temps de trajet au Vietnam
                  </a>
                </>
              }
            />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <SectionHead
              kicker="Le prix"
              title={`Dix jours à partir de ${euro(trip.priceFrom)} par personne`}
              lede="Base deux voyageurs en chambre double, hors vols internationaux."
            />
            <p>
              Ce prix comprend les hébergements, les petits-déjeuners et les
              repas du programme, un guide francophone à chaque étape, le
              véhicule privé avec chauffeur, les entrées des sites et la nuit en
              jonque en pension complète. Les vols Paris–Hanoï ajoutent 600 à
              950 € selon la saison.
            </p>
            {grandNord && (
              <p>
                Pour le Grand Nord, «&nbsp;{grandNord.name}&nbsp;» (
                {grandNord.days} jours, à partir de {euro(grandNord.priceFrom)})
                enchaîne Ha Giang, Cao Bang et Ba Be, puis descend jusqu&apos;aux
                grottes de Phong Nha.{" "}
                <a className="lnk" href={tripUrl(grandNord.slug)}>
                  Voir ce circuit
                </a>
              </p>
            )}
            <p className="note">
              <a className="lnk" href="/budget-voyage-vietnam/">
                Le budget poste par poste
              </a>
            </p>
          </div>
        </section>

        <section className="sec sec--sand">
          <div className="wrap">
            <h2 className="d2">Quand partir au Nord</h2>
            <p>
              <b>De mars à mai, et de septembre à novembre.</b> Mars et avril
              sont secs et doux. Septembre et octobre apportent la moisson et le
              ciel le plus dégagé en montagne. En hiver, gardez Hanoï, Ninh Binh
              et la baie, et laissez les hauts massifs&nbsp;: il y fait moins de
              10&nbsp;°C, souvent dans la brume.
            </p>
            <p className="note">
              <a className="lnk" href="/blog/quand-partir-nord-vietnam/">
                Le calendrier du Nord mois par mois
              </a>{" "}
              ·{" "}
              <a className="lnk" href="/nord-ou-sud-vietnam/">Nord ou Sud&nbsp;?</a>{" "}
              ·{" "}
              <a className="lnk" href="/blog/ha-giang-sans-moto/">Ha Giang sans moto</a>
            </p>
          </div>
        </section>

        <section className="sec" id="faq">
          <div className="wrap">
            <SectionHead kicker="Questions fréquentes" title="Ce qu'on nous demande sur le Nord" />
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
