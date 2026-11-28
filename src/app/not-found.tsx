import { Button } from "@/components/ui/Button";
import { Halo } from "@/components/ui/Marks";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden">
      <Halo className="pointer-events-none absolute left-1/2 top-1/2 w-[46rem] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-30" />
      <div className="container-sw py-32 text-center">
        <p className="label-text text-bronze">Erreur 404</p>
        <h1 className="display-text mt-6 text-[clamp(2.4rem,7vw,4.6rem)]">
          Cette page <span className="text-metal">n&apos;existe pas.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base text-sand">
          Le lien est peut-être incomplet ou la page a été déplacée.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/">Retour à l&apos;accueil</Button>
          <Button href="/reserver" variant="ghost">
            Réserver ma séance offerte
          </Button>
        </div>
      </div>
    </section>
  );
}
