import type { Metadata } from "next";
import { Header, MobileBar } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DataTable } from "@/components/DataTable";
import { Closing, Fil, JsonLd, SectionHead } from "@/components/ui";
import { GuideMeta, articleNode } from "@/components/GuideMeta";
import { breadcrumb } from "@/components/JsonLd";
import { getSite, getGuide } from "@/lib/content";

/**
 * The only page on the site where a mistake costs someone their flight.
 *
 * Two consequences for how it is written. First, the verification date is
 * hard-coded rather than computed: a timestamp that advances on its own at every
 * build would assert a check that never happened. Second, the official source is
 * quoted in full rather than summarised, so the reader can see for themselves
 * whether the rule has moved since.
 *
 * Vietnam's entry rules have changed three times since 2022. This page must be
 * re-read every season, not written once and forgotten.
 */
const VERIFIE_LE = "28 octobre 2026";
const SOURCE =
  "https://www.diplomatie.gouv.fr/fr/information-par-pays/vietnam/conseils-aux-voyageurs-entree-sejour";

const CAS = [
  {
    duree: "45 jours ou moins",
    besoin: "Aucun visa",
    detail:
      "Dispense pour les ressortissants français depuis le 15 août 2023, quel que soit le motif du voyage. Les jours d'entrée et de sortie comptent tous les deux dans les 45.",
  },
  {
    duree: "Plus de 45 jours",
    besoin: "E-visa",
    detail:
      "Jusqu'à 90 jours, à entrées multiples. Demande en ligne sur le portail national de l'immigration, avant le départ.",
  },
  {
    duree: "Séjour fractionné",
    besoin: "À vérifier",
    detail:
      "Un circuit qui sort du pays puis y revient — Cambodge, Laos — relève de règles qui ont changé plusieurs fois. Nous confirmons le cas de chaque voyageur au moment du devis plutôt que de l'énoncer ici.",
  },
];


export async function generateMetadata(): Promise<Metadata> {
  const g = await getGuide("visa-vietnam");
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: "/visa-vietnam" },
    openGraph: {
      type: "article",
      title: g.ogTitle,
      description: g.ogDescription,
      images: [{ url: `/photos/og/${g.photo}.jpg`, width: 1200, height: 630, alt: g.photoAlt }],
    },
  };
}

export default async function Visa() {
  const guide = await getGuide("visa-vietnam");
  const site = await getSite();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      articleNode(guide, site),
      {
        "@type": "FAQPage",
        "@id": `${site.url}/visa-vietnam/#faq`,
        mainEntity: guide.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      breadcrumb(site.url, [
        { name: "Accueil" },
        { name: "Visa et formalités", path: "/visa-vietnam" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Header />

      <main id="contenu">
        <section className="sec sec--sand">
          <div className="wrap">
            <Fil
              items={[{ label: "Accueil", href: "/" }, { label: "Visa et formalités" }]}
            />
            <h1 className="d1">Faut-il un visa pour le Vietnam ?</h1>
            <p className="lede">
              <b>Non, pas pour un séjour de 45 jours ou moins.</b> Les
              ressortissants français en sont dispensés depuis le 15 août 2023,
              quel que soit le motif du voyage. Au-delà, un e-visa de 90 jours à
              entrées multiples se demande en ligne. Dans tous les cas, le
              passeport doit être valable <b>au moins six mois à la date
              d&apos;entrée</b> — pas à la date du retour.
            </p>
            <GuideMeta guide={guide} />
            <p className="maj">
              Vérifié le {VERIFIE_LE} auprès du{" "}
              <a className="lnk" href={SOURCE} rel="noopener">
                ministère de l&apos;Europe et des Affaires étrangères
              </a>
              . Les règles d&apos;entrée au Vietnam ont changé trois fois depuis
              2022 : confirmez-les à la date de votre départ.
            </p>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <h2 className="d2">Ce qu&apos;il vous faut, selon la durée</h2>
            <DataTable
              caption="Formalités d'entrée au Vietnam pour un ressortissant français."
              columns={["Durée du séjour", "Document", "Détail"]}
              rows={CAS.map((c) => [c.duree, <b key="b">{c.besoin}</b>, c.detail])}
              note={
                <>
                  La dispense vaut pour les ressortissants français. Un
                  voyageur d&apos;une autre nationalité dans le même groupe peut
                  relever d&apos;un régime différent : signalez-le-nous au moment
                  du devis, nous vérifions pour chaque passeport.
                </>
              }
            />
          </div>
        </section>

        <section className="sec sec--sand">
          <div className="wrap">
            <SectionHead
              kicker="Le piège à connaître"
              title="Les faux sites officiels"
              lede="C'est, de loin, le motif de réclamation le plus fréquent sur les formalités vietnamiennes."
            />
            <div className="guide">
              <article className="guide__bloc">
                <h3 className="d3">Comment ils fonctionnent</h3>
                <p>
                  Des dizaines de sites commerciaux achètent les premières
                  places publicitaires sur « e-visa Vietnam », reprennent les
                  couleurs d&apos;un site d&apos;État et facturent 80 à 150 € un
                  formulaire officiel qui en coûte 25 à 50 $. Certains se
                  contentent de recopier votre demande sur le vrai portail ;
                  d&apos;autres encaissent sans rien déposer.
                </p>
              </article>
              <article className="guide__bloc">
                <h3 className="d3">Comment les reconnaître</h3>
                <p>
                  Un seul critère tient : l&apos;adresse du site se termine par{" "}
                  <b>.gov.vn</b>. Tout le reste — mentions « officiel »,
                  drapeaux, numéros de service — s&apos;imite sans peine. Le
                  paiement officiel se fait en dollars américains et la réponse
                  arrive par courriel sous forme de PDF à imprimer.
                </p>
              </article>
              <article className="guide__bloc">
                <h3 className="d3">Ce que nous faisons</h3>
                <p>
                  Nous ne demandons pas le visa à votre place et ne facturons
                  aucun frais de dossier : la démarche se fait en vingt minutes
                  et vous n&apos;avez pas à nous confier votre passeport. Nous
                  vous envoyons le lien du portail officiel avec le devis, et
                  nous relisons votre dossier avant envoi si vous le souhaitez.
                </p>
              </article>
              {/* Ajouté quand la résolution a été votée, et formulé pour que
                  la page reste juste si rien ne sort : ce qui est voté n'est
                  pas ce qui s'applique au guichet, et c'est exactement la
                  confusion que les articles de presse ont créée. */}
              <article className="guide__bloc">
                <h3 className="d3">La réforme du 1ᵉʳ janvier 2027</h3>
                <p>
                  Une résolution adoptée fin 2026 prend effet le 1ᵉʳ janvier
                  2027. Elle demande au gouvernement d&apos;élargir les
                  exemptions de visa et d&apos;ouvrir des régimes
                  expérimentaux pour les travailleurs à distance, les séjours
                  médicaux et les longs séjours touristiques.
                </p>
                <p>
                  Ce qu&apos;elle ne fait pas&nbsp;: changer quoi que ce soit
                  au guichet. Une résolution fixe un cap, les textes
                  d&apos;application fixent les règles, et ils n&apos;étaient
                  pas parus à la dernière relecture de cette page. Pour un
                  ressortissant français en 2027, la situation reste donc celle
                  décrite plus haut — dispense de quarante-cinq jours, ou
                  e-visa. Nous relisons cette page chaque trimestre, et la date
                  de mise à jour figure en haut.
                </p>
              </article>
              <article className="guide__bloc">
                <h3 className="d3">Si vous perdez le passeport sur place</h3>
                <p>
                  La dispense disparaît avec le tampon d&apos;entrée, et il faut
                  un visa de sortie pour repartir.{" "}
                  <a href="/blog/passeport-perdu-vietnam/">
                    Les démarches, dans l&apos;ordre
                  </a>
                  .
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="sec" id="faq">
          <div className="wrap">
            <SectionHead
              kicker="Questions fréquentes"
              title="Ce qu'on nous demande sur les formalités"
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

        <Closing
          title="Un doute sur votre situation ?"
          body="Nationalité particulière, passeport bientôt périmé, circuit qui passe par le Cambodge : écrivez-nous avant de réserver vos vols. Nous vérifions, et nous le disons si quelque chose ne passe pas."
        />
      </main>

      <Footer />
      <MobileBar />
    </>
  );
}
