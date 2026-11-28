import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales & confidentialité",
  description: `Mentions légales et politique de confidentialité du site ${site.name}.`,
  robots: { index: false, follow: true },
};

function Row({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-1 border-b hairline py-4 sm:flex-row sm:gap-8">
      <dt className="label-text w-56 shrink-0 text-ivory/45">{label}</dt>
      <dd className="text-ivory">{value}</dd>
    </div>
  );
}

const h2 = "display-text mt-16 text-2xl md:text-3xl";
const p = "mt-4 max-w-3xl text-base leading-relaxed text-sand";

export default function MentionsLegalesPage() {
  const { legal, contact } = site;

  return (
    <>
      <PageHeader kicker="Informations légales" title="Mentions légales." />

      <section>
        <div className="container-sw pb-24 pt-12">
          <h2 className="display-text text-2xl md:text-3xl">Éditeur du site</h2>
          <dl className="mt-4 max-w-3xl">
            <Row label="Nom commercial" value={site.name} />
            <Row label="Éditeur" value={legal.editor} />
            <Row label="Statut" value={legal.status} />
            <Row label="Adresse" value={legal.address} />
            <Row label="Immatriculation" value={legal.registration} />
            <Row
              label="Directeur de la publication"
              value={legal.publicationDirector}
            />
            <Row label="Téléphone" value={contact.phone} />
            <Row label="E-mail" value={contact.email} />
          </dl>

          <h2 className={h2}>Hébergement</h2>
          <p className={p}>
            Ce site est hébergé par GitHub, Inc. (service GitHub Pages), 88
            Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis —
            github.com.
          </p>

          <h2 className={h2}>Propriété intellectuelle</h2>
          <p className={p}>
            Le nom {site.name}, le logo et les contenus de ce site sont la
            propriété de leur éditeur. Toute reproduction sans autorisation
            est interdite. Certaines photographies d&apos;illustration
            proviennent de la banque d&apos;images libre de droits Unsplash.
          </p>

          <h2 className={h2}>Données personnelles</h2>
          <p className={p}>
            Les formulaires de réservation et de plan alimentaire ne sont pas
            enregistrés par ce site : aucune donnée n&apos;est stockée sur un
            serveur. Les informations saisies servent uniquement à préparer
            votre demande, que vous choisissez ensuite d&apos;envoyer vous-même
            au coach (WhatsApp ou e-mail).
          </p>
          <p className={p}>
            Les données reçues sont utilisées exclusivement pour répondre à
            votre demande et organiser votre accompagnement. Elles ne sont ni
            vendues ni transmises à des tiers. Vous pouvez à tout moment
            demander leur consultation, leur rectification ou leur suppression
            en contactant {site.name}
            {contact.email ? ` à l'adresse ${contact.email}` : ""}.
          </p>

          <h2 className={h2}>Cookies</h2>
          <p className={p}>
            Ce site n&apos;utilise ni cookie publicitaire, ni outil de mesure
            d&apos;audience, ni traceur tiers. Seule une information technique
            est conservée le temps de votre visite dans votre navigateur, pour
            ne pas réafficher l&apos;écran d&apos;accueil à chaque page.
          </p>

          <h2 className={h2}>Santé</h2>
          <p className={p}>
            {site.name} propose un accompagnement sportif. Il ne remplace pas
            un avis, un diagnostic ou un traitement médical. En cas de doute,
            de blessure ou de pathologie, consultez un professionnel de santé
            avant de commencer ou de reprendre une activité physique.
          </p>
        </div>
      </section>
    </>
  );
}
