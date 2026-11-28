import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Transformations } from "@/components/home/Transformations";
import { FinalCTA } from "@/components/home/FinalCTA";
import { temoignages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Résultats & témoignages",
  description:
    "Transformations et témoignages réels des clients SO WORKFIT. Objectif, durée, résultat — sans promesses irréalistes.",
};

export default function ResultatsPage() {
  return (
    <>
      <PageHeader
        kicker="Résultats"
        title={
          <>
            Ce qui compte :
            <br />
            <span className="text-metal">votre progression.</span>
          </>
        }
        lede="Aucun chiffre gonflé, aucun avis inventé. Uniquement de vrais parcours et de vraies voix."
      />

      <Transformations />

      {/* Témoignages — affichés uniquement s'il existe de vrais avis */}
      {temoignages.length > 0 && (
        <section className="border-t hairline bg-coal">
          <div className="container-sw py-20 md:py-28">
            <Reveal>
              <p className="label-text text-bronze">Témoignages</p>
              <h2 className="display-text mt-5 text-[clamp(2rem,5vw,3.4rem)]">
                Leurs mots, <span className="text-metal">pas les nôtres.</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {temoignages.map((t, i) => (
                <Reveal key={t.prenom + i} delay={i * 0.08} className="h-full">
                  <blockquote className="flex h-full flex-col justify-between rounded-2xl bg-noir p-7 shadow-[0_2px_16px_rgba(29,29,31,0.05)]">
                    <p className="serif-accent text-lg text-ivory">
                      « {t.texte} »
                    </p>
                    <footer className="label-text mt-6 text-bronze">
                      {t.prenom} · {t.coaching}
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCTA />
    </>
  );
}
