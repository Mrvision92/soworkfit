import Link from "next/link";
import { Monogram } from "@/components/Logo";
import { site } from "@/lib/site";

const coachingLinks = [
  { href: "/coaching#prive", label: "Coaching privé" },
  { href: "/coaching#collectif", label: "Coaching collectif" },
  { href: "/enfants", label: "Enfants (7–15 ans)" },
  { href: "/football", label: "Football (7–16 ans)" },
  { href: "/plan-alimentaire", label: "Plan alimentaire" },
  { href: "/ebook", label: "E-book — Le Programme" },
];

const objectifLinks = [
  { href: "/perte-de-poids", label: "Perte de poids" },
  { href: "/prise-de-masse", label: "Prise de masse" },
  { href: "/remise-en-forme", label: "Remise en forme" },
  { href: "/performance", label: "Performance" },
  { href: "/reeducation", label: "Rééducation" },
];

const linkCls =
  "text-sm text-ivory/70 transition-colors hover:text-champagne";

export function Footer() {
  const { phone, whatsapp, email, instagram } = site.contact;

  return (
    <footer className="border-t hairline bg-coal">
      <div className="container-sw pb-28 pt-14 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Monogram className="w-14" />
            <p className="display-text mt-5 text-xl">
              SO <span className="text-metal">WORKFIT</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-sand">
              Coaching sportif personnalisé — {site.experienceYears} ans
              d&apos;expérience.
            </p>
          </div>

          <nav aria-label="Coachings">
            <p className="label-text mb-4 text-bronze">Coachings</p>
            <ul className="space-y-3">
              {coachingLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Objectifs">
            <p className="label-text mb-4 text-bronze">Objectifs</p>
            <ul className="space-y-3">
              {objectifLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label-text text-bronze">{site.offers.firstSession}</p>
            <Link
              href="/reserver"
              className="display-text mt-3 inline-block text-2xl text-ivory transition-colors hover:text-champagne"
            >
              Réserver →
            </Link>
            <ul className="mt-6 space-y-3">
              {phone && (
                <li>
                  <a href={`tel:${phone}`} className={linkCls}>
                    {phone}
                  </a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`} className={linkCls}>
                    {email}
                  </a>
                </li>
              )}
              {instagram && (
                <li>
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    Instagram
                  </a>
                </li>
              )}
              <li>
                <Link href="/a-propos" className={linkCls}>
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className={linkCls}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t hairline pt-6 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/mentions-legales"
              className="transition-colors hover:text-champagne"
            >
              Mentions légales & confidentialité
            </Link>
            <span>Première séance offerte — sans engagement.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
