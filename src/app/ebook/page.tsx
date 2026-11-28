import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Chevron, Halo } from "@/components/ui/Marks";
import { EbookCover } from "@/components/ebook/EbookCover";
import { BuyButton } from "@/components/ebook/BuyButton";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "E-book — Le Programme SO WORKFIT",
  description: `Programme d'entraînement pour tous les niveaux, programme alimentaire et suivi à distance avec un coach professionnel. Par ${site.name}, ${site.experienceYears} ans de coaching.`,
};

const niveaux = [
  {
    level: "Débutant",
    text: "Vous commencez ou reprenez le sport. Des séances accessibles pour poser les bases : mouvements, posture, régularité.",
  },
  {
    level: "Intermédiaire",
    text: "Vous vous entraînez déjà. Plus de volume, plus d'intensité, et une progression enfin structurée.",
  },
  {
    level: "Avancé",
    text: "Vous voulez aller plus loin. Des séances exigeantes pour continuer à progresser sans stagner.",
  },
];

const etapes = [
  ["01", "Vous commandez", "Paiement en ligne, en quelques secondes."],
  ["02", "Vous recevez le programme", "Le PDF arrive par e-mail juste après le paiement."],
  ["03", "Vous démarrez, suivi", "Un coach professionnel vous accompagne à distance."],
];

const faq = [
  [
    "Sous quel format est l'e-book ?",
    "Un fichier PDF, lisible sur téléphone, tablette et ordinateur. Vous le gardez à vie.",
  ],
  [
    "Comment je le reçois ?",
    "Juste après le paiement, vous recevez un lien de téléchargement par e-mail.",
  ],
  [
    "Je suis débutant, est-ce pour moi ?",
    "Oui. Le programme est organisé par niveau : vous commencez exactement là où vous en êtes, et vous progressez à votre rythme.",
  ],
  [
    "Comment fonctionne le suivi à distance ?",
    "Un coach professionnel reste disponible pour répondre à vos questions et ajuster le programme selon vos progrès et vos retours. Vous n'êtes jamais seul face au programme.",
  ],
  [
    "Le programme alimentaire, c'est un régime ?",
    "Non. Ce sont des repères simples et durables, adaptés à votre objectif — pas un régime restrictif.",
  ],
  [
    "Y a-t-il des précautions à prendre ?",
    "En cas de problème de santé, de blessure ou de grossesse, demandez l'avis d'un médecin avant de commencer. Le programme ne remplace pas un avis médical.",
  ],
];

const piliers = [
  { kicker: "01", title: "Programme d'entraînement", items: site.ebook.training },
  { kicker: "02", title: "Programme alimentaire", items: site.ebook.nutrition },
  { kicker: "03", title: "Suivi à distance", items: site.ebook.followUp },
];

function PriceTag({ light = false }: { light?: boolean }) {
  const { price, oldPrice } = site.ebook;
  if (!price) return null;
  return (
    <p className="flex items-baseline gap-3">
      <span
        className={`display-text text-5xl ${light ? "text-white" : "text-ivory"}`}
      >
        {price}
      </span>
      {oldPrice && (
        <span
          className={`text-xl line-through ${light ? "text-white/45" : "text-sand"}`}
        >
          {oldPrice}
        </span>
      )}
    </p>
  );
}

export default function EbookPage() {
  return (
    <>
      {/* ——— Hero sombre ——— */}
      <section className="relative isolate overflow-hidden bg-[#0a0908]">
        <div className="pointer-events-none absolute right-[-10%] top-1/2 hidden w-[48rem] -translate-y-1/2 opacity-30 lg:block">
          <div className="anim-spin-slow">
            <Halo className="w-full" />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_72%_50%,rgba(214,176,120,0.16),transparent_70%)]" />

        <div className="container-sw relative grid min-h-svh items-center gap-14 pb-20 pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          <Reveal punch>
            <p className="label-text flex items-center gap-3 text-[#d9b478]">
              <Chevron className="w-3.5 -rotate-90" />
              E-book · {site.ebook.subtitle}
            </p>
            <h1 className="display-text mt-6 text-white text-[clamp(2.3rem,4.3vw,3.7rem)]">
              <span className="lg:whitespace-nowrap">
                {site.experienceYears} ans de coaching,
              </span>
              <br />
              <span className="text-metal-light lg:whitespace-nowrap">
                en un seul programme.
              </span>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/75">
              Un programme d&apos;entraînement pour tous les niveaux, un
              programme alimentaire simple à suivre, et un coach professionnel
              qui vous suit à distance.
            </p>

            <div className="mt-9">
              <PriceTag light />
            </div>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <BuyButton className="text-white" />
              <Button
                href="#contenu"
                variant="ghost"
                className="!border-white/30 !bg-transparent !text-white hover:!border-[#e6cfa3] hover:!text-[#e6cfa3]"
              >
                Voir le contenu
              </Button>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-6">
              {[
                `Format ${site.ebook.format}`,
                "Tous niveaux",
                "Envoi immédiat par e-mail",
                "Suivi coach inclus",
              ].map((b) => (
                <li key={b} className="label-text text-white/60">
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <EbookCover size={290} />
          </Reveal>
        </div>
      </section>

      {/* ——— Pour qui ——— */}
      <section>
        <div className="container-sw py-20 md:py-28">
          <SectionHeading
            kicker="Pour qui ?"
            title={
              <>
                Quel que soit
                <br />
                <span className="text-metal">votre niveau.</span>
              </>
            }
            lede="Le programme s'adapte à votre point de départ. Vous choisissez votre niveau, vous suivez le plan."
          />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {niveaux.map((n, i) => (
              <Reveal key={n.level} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl bg-coal p-8 shadow-[0_2px_16px_rgba(29,29,31,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(29,29,31,0.08)]">
                  <p className="label-text text-bronze">Niveau</p>
                  <h3 className="display-text mt-3 text-2xl">{n.level}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-sand">
                    {n.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Contenu ——— */}
      <section id="contenu" className="scroll-mt-20 border-t hairline bg-coal">
        <div className="container-sw py-20 md:py-28">
          <SectionHeading
            kicker="Ce que vous obtenez"
            title={
              <>
                Trois piliers,
                <br />
                <span className="text-metal">un seul objectif.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {piliers.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-3xl bg-noir p-8 md:p-10">
                  <p className="display-text text-metal text-3xl">{p.kicker}</p>
                  <h3 className="display-text mt-5 text-2xl">{p.title}</h3>
                  <ul className="mt-6 space-y-4">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3 text-sm leading-relaxed text-ivory/80">
                        <svg
                          viewBox="0 0 16 16"
                          aria-hidden
                          className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                        >
                          <path
                            d="M3 8.5l3 3 7-7"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Comment ça marche ——— */}
      <section className="border-t hairline">
        <div className="container-sw py-20 md:py-28">
          <SectionHeading
            kicker="Comment ça marche"
            title={
              <>
                Commandé ce soir,
                <br />
                <span className="text-metal">commencé demain.</span>
              </>
            }
          />
          <ol className="mt-14 grid gap-4 md:grid-cols-3">
            {etapes.map(([num, title, text], i) => (
              <Reveal key={num} delay={i * 0.08} className="h-full">
                <li className="h-full rounded-2xl bg-coal p-8 shadow-[0_2px_16px_rgba(29,29,31,0.05)]">
                  <p className="display-text text-metal text-4xl">{num}</p>
                  <h3 className="display-text mt-5 text-xl">{title}</h3>
                  <p className="mt-2 text-sm text-sand">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ——— Offre ——— */}
      <section id="offre" className="relative isolate overflow-hidden bg-[#0a0908]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_0%,rgba(214,176,120,0.14),transparent_70%)]" />
        <div className="container-sw relative py-24 md:py-32">
          <Reveal punch>
            <div className="mx-auto grid max-w-4xl items-center gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur md:grid-cols-[0.8fr_1.2fr] md:p-12">
              <EbookCover size={200} />
              <div>
                <p className="label-text text-[#d9b478]">L&apos;offre complète</p>
                <h2 className="display-text mt-3 text-3xl text-white md:text-4xl">
                  {site.ebook.title}
                </h2>
                <ul className="mt-6 space-y-3">
                  {[
                    "Programme d'entraînement — 3 niveaux",
                    "Programme alimentaire",
                    "Suivi à distance avec un coach professionnel",
                    `Format ${site.ebook.format}, à vie, sur tous vos écrans`,
                  ].map((it) => (
                    <li key={it} className="flex gap-3 text-sm text-white/80">
                      <span aria-hidden className="text-[#d9b478]">
                        ✓
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <PriceTag light />
                </div>
                <div className="mt-6">
                  <BuyButton full className="text-white" />
                </div>
                {site.ebook.checkoutUrl && (
                  <p className="mt-4 text-center text-xs text-white/45">
                    Paiement sécurisé · Envoi immédiat par e-mail
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— FAQ ——— */}
      <section className="border-t hairline">
        <div className="container-sw py-20 md:py-28">
          <SectionHeading
            kicker="Questions fréquentes"
            title={
              <>
                Tout ce qu&apos;il faut
                <br />
                <span className="text-metal">savoir avant de commencer.</span>
              </>
            }
          />
          <div className="mt-12 max-w-3xl divide-y divide-ivory/10 border-y hairline">
            {faq.map(([q, a]) => (
              <details key={q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-ivory [&::-webkit-details-marker]:hidden">
                  {q}
                  <span
                    aria-hidden
                    className="text-2xl font-light text-bronze transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Passerelle coaching ——— */}
      <section className="relative isolate overflow-hidden border-t hairline bg-coal">
        <div className="pointer-events-none absolute inset-0 glow-bronze" />
        <div className="container-sw py-24 text-center md:py-28">
          <Reveal>
            <p className="label-text text-bronze">Envie d&apos;aller plus loin ?</p>
            <h2 className="display-text mx-auto mt-5 max-w-2xl text-[clamp(2rem,5vw,3.4rem)]">
              Le coaching en personne,{" "}
              <span className="text-metal">première séance offerte.</span>
            </h2>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <BuyButton />
              <Button href="/reserver" variant="ghost">
                Réserver ma séance offerte
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
