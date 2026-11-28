import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Chevron } from "@/components/ui/Marks";
import { transformations } from "@/lib/site";

/** Préfixe de déploiement (GitHub Pages) — vide en local. */
const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Section résultats — alimentée uniquement par de vrais parcours
 * (`transformations` dans src/lib/site.ts). Liste vide : encart d'attente
 * qui renvoie vers la séance offerte, sans rien inventer.
 */
export function Transformations() {
  return (
    <section id="resultats" className="border-t hairline">
      <div className="container-sw py-20 md:py-28">
        <SectionHeading
          kicker="Résultats"
          title={
            <>
              Des progressions
              <br />
              <span className="text-metal">réelles.</span>
            </>
          }
          lede="Ici, uniquement de vrais parcours — objectif, durée, résultat. Jamais de promesse irréaliste."
        />

        {transformations.length === 0 ? (
          <Reveal delay={0.1}>
            <div className="mt-14 flex flex-col items-start gap-8 rounded-3xl bg-coal p-8 shadow-[0_2px_16px_rgba(29,29,31,0.05)] md:flex-row md:items-center md:justify-between md:p-12">
              <div className="max-w-xl">
                <p className="label-text flex items-center gap-3 text-bronze">
                  <Chevron className="w-3.5 -rotate-90" />
                  Premières transformations
                </p>
                <p className="display-text mt-4 text-2xl md:text-3xl">
                  Les premiers avant / après seront publiés ici,{" "}
                  <span className="text-metal">avec l&apos;accord de nos clients.</span>
                </p>
                <p className="mt-4 text-base text-sand">
                  Et si le prochain parcours, c&apos;était le vôtre ?
                </p>
              </div>
              <Button href="/reserver" className="shrink-0">
                Réserver ma séance offerte
              </Button>
            </div>
          </Reveal>
        ) : (
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {transformations.map((t, i) => (
              <Reveal key={t.avant} delay={i * 0.1}>
                <figure className="overflow-hidden rounded-3xl bg-coal shadow-[0_2px_16px_rgba(29,29,31,0.05)]">
                  <div className="grid grid-cols-2 gap-px bg-ivory/10">
                    {[
                      ["Avant", t.avant],
                      ["Après", t.apres],
                    ].map(([label, src]) => (
                      <div key={label} className="relative aspect-[3/4]">
                        <Image
                          src={`${bp}${src}`}
                          alt={`${t.prenom} — ${label.toLowerCase()}`}
                          fill
                          sizes="(min-width: 768px) 25vw, 50vw"
                          className="object-cover"
                        />
                        <span className="label-text absolute left-3 top-3 rounded-full bg-coal/90 px-3 py-1 text-ivory">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <figcaption className="grid grid-cols-3 gap-4 p-5">
                    {[
                      ["Objectif", t.objectif],
                      ["Durée", t.duree],
                      ["Résultat", t.resultat],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <p className="label-text text-bronze/80">{k}</p>
                        <p className="mt-1 text-sm text-ivory">{v}</p>
                      </div>
                    ))}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
