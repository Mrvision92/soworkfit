import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { EbookCover } from "@/components/ebook/EbookCover";
import { site } from "@/lib/site";

/** Vitrine de l'e-book sur l'accueil — pour ceux qui veulent s'entraîner en autonomie. */
export function EbookTeaser() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0a0908]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_70%_at_25%_50%,rgba(214,176,120,0.16),transparent_70%)]" />
      <div className="container-sw relative grid items-center gap-12 py-20 md:grid-cols-[0.8fr_1.2fr] md:py-24">
        <Reveal>
          <EbookCover size={220} />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="label-text text-[#d9b478]">Nouveau · E-book</p>
          <h2 className="display-text mt-5 text-white text-[clamp(2rem,3.8vw,3rem)]">
            <span className="lg:whitespace-nowrap">Pas près de la salle ?</span>
            <br />
            <span className="text-metal-light lg:whitespace-nowrap">
              Le programme vient à vous.
            </span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70 md:text-lg">
            Entraînement pour tous les niveaux, programme alimentaire et suivi à
            distance avec un coach professionnel — la méthode {site.name}, où
            que vous soyez.
          </p>
          <div className="mt-8">
            <Button href="/ebook">Découvrir l&apos;e-book</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
