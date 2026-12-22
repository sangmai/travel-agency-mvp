import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header, MobileBar } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DataTable } from "@/components/DataTable";
import { QuoteForm } from "@/components/QuoteForm";
import { Fil, JsonLd, PriceFrom, SectionHead } from "@/components/ui";
import { GuideMeta, articleNode } from "@/components/GuideMeta";
import { breadcrumb } from "@/components/JsonLd";
import { getBudget, getGuide, getProcess, getSite, getTrips, tripUrl, TRIP_BASE, lien } from "@/lib/content";

/**
 * Page d'intention pour « circuit privé vietnam ». L'article « sur mesure ou
 * circuit organisé » aide à choisir entre privé et groupe ; cette page
 * s'adresse à qui a déjà choisi le privé. Prix, gammes et étapes sont lus dans
 * content/, sauf l'exemple 1 450 → 1 050 €, repris de la FAQ budget.
 */
const PERIMETRE = [
  ["Véhicule et chauffeur", "Oui", "Réservés à votre groupe pour tous les transferts"],
  ["Guide francophone", "Oui", "Un guide à chaque étape ; un accompagnateur unique en gamme signature"],
  ["Dates et rythme", "Oui", "Pas de départ fixe, pas de nombre minimum au-delà de deux"],
  ["Nuit en jonque", "Votre cabine", "Le bateau est partagé, sauf jonque privatisée"],
  ["Train de nuit et vols intérieurs", "Non", "Transports publics, billets réservés pour vous"],
];

export async function generateMetadata(): Promise<Metadata> {
  const g = await getGuide("circuit-prive-vietnam");
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: "/circuit-prive-vietnam" },
    openGraph: {
      type: "article",
      title: g.ogTitle,
      description: g.ogDescription,
      images: [{ url: `/photos/og/${g.photo}.jpg`, width: 1200, height: 630, alt: g.photoAlt }],
    },
  };
}

export default async function CircuitPrive() {
  const guide = await getGuide("circuit-prive-vietnam");
  const [site, trips] = await Promise.all([getSite(), getTrips()]);
  const [budget, process] = await Promise.all([getBudget(), getProcess()]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      articleNode(guide, site),
      {
        "@type": "FAQPage",
        "@id": `${site.url}/circuit-prive-vietnam/#faq`,
        mainEntity: guide.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      breadcrumb(site.url, [
        { name: "Accueil" },
        { name: "Circuits", path: TRIP_BASE },
        { name: "Circuit privé", path: "/circuit-prive-vietnam" },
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
                { label: "Circuit privé" },
              ]}
            />
            <h1 className="d1">Circuit privé au Vietnam&nbsp;: votre guide, votre chauffeur, vos dates</h1>
            <p className="lede">
              <b>Un circuit privé est un voyage où le véhicule, le chauffeur et
              le guide ne servent que votre groupe.</b> Vous partez à la date de
              votre choix, à deux comme à dix, et personne d&apos;autre ne monte
              à bord. Nos six circuits fonctionnent tous ainsi.
            </p>
            <GuideMeta guide={guide} />
            <p className="cta-row">
              <a className="btn btn--amber" href="#devis">Demander un devis gratuit</a>
            </p>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <h2 className="d2">Ce qui est privé, et ce qui se partage encore</h2>
            <p>
              Le mot «&nbsp;privé&nbsp;» ne couvre pas tout. Voici où passe la
              limite sur nos circuits, pour comparer deux devis sans surprise.
            </p>
            <DataTable
              caption="Ce que recouvre un circuit privé chez nous."
              columns={["Prestation", "Privée ?", "Précision"]}
              rows={PERIMETRE.map((r) => [<b key="p">{r[0]}</b>, r[1], r[2]])}
            />
          </div>
        </section>

        <section className="sec sec--sand">
          <div className="wrap">
            <h2 className="d2">Ce que ça coûte, et pourquoi le nombre compte</h2>
            <p>
              <b>Le guide et le véhicule se facturent au groupe, pas à la
              personne.</b> À quatre, leur coût par tête est divisé par deux par
              rapport à un couple&nbsp;: un même circuit peut passer de 1&nbsp;450
              à 1&nbsp;050&nbsp;€ par personne, avec les mêmes hôtels.
            </p>
            <DataTable
              caption="Prix par personne et par jour, base deux voyageurs, hors vols internationaux."
              columns={["Gamme", "Hébergement", "Par jour"]}
              rows={budget.map((b) => [<b key="g">{b.gamme}</b>, b.hotel, b.perDay])}
              note={
                <>
                  <a className="lnk" href="/budget-voyage-vietnam/">
                    Le budget poste par poste
                  </a>
                </>
              }
            />
            <p>
              <b>Si vous voyagez seul avec un budget serré, un départ en groupe
              sera souvent moins cher.</b>{" "}
              <a className="lnk" href="/blog/voyage-sur-mesure-ou-circuit-organise/">
                Nous expliquons dans quels cas le groupe l&apos;emporte
              </a>
            </p>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <h2 className="d2">Comment se construit le vôtre</h2>
            <ol className="art__liste">
              {process.map((p) => (
                <li key={p.step}>
                  <b>{p.title}.</b> {p.body}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec sec--jade">
          <div className="wrap wrap--wide">
            <SectionHead
              kicker="Points de départ"
              title="Six circuits privés à adapter"
              lede="Choisissez le plus proche de votre idée : les étapes, les hôtels et la durée se modifient sans frais jusqu'au départ."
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
            <p className="cta-row">
              <a className="btn btn--amber" href={lien("/organiser-son-voyage-au-vietnam")}>
                Tester mon itinéraire
              </a>
            </p>
          </div>
        </section>

        <section className="sec" id="faq">
          <div className="wrap">
            <SectionHead kicker="Questions fréquentes" title="Ce qu'on nous demande sur le circuit privé" />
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

        <QuoteForm />
      </main>

      <Footer />
      <MobileBar devis="#devis" />
    </>
  );
}
