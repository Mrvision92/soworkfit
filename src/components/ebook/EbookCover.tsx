import Image from "next/image";
import { site } from "@/lib/site";

/** Préfixe de déploiement (GitHub Pages) — vide en local. */
const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Maquette 3D de l'e-book, entièrement en CSS : couverture, tranche,
 * pages et ombre portée. `size` règle la largeur de la couverture.
 */
export function EbookCover({ size = 270 }: { size?: number }) {
  const w = size;
  const h = Math.round(size * 1.38);
  const t = Math.round(size * 0.1); // épaisseur

  return (
    <div
      className="relative mx-auto [perspective:1800px]"
      style={{ width: w + t * 2, height: h + 60 }}
      aria-hidden
    >
      <div className="anim-float relative mx-auto" style={{ width: w, height: h }}>
        <div
          className="relative h-full w-full [transform-style:preserve-3d] [transform:rotateY(-26deg)_rotateX(5deg)]"
        >
          {/* Couverture */}
          <div
            className="absolute inset-0 overflow-hidden rounded-r-md rounded-l-sm bg-[linear-gradient(160deg,#1b1813_0%,#0d0c0a_55%,#060504_100%)] shadow-[inset_0_0_0_1px_rgba(230,207,163,0.18)]"
            style={{ transform: `translateZ(${t / 2}px)` }}
          >
            {/* Pli de reliure */}
            <div className="absolute inset-y-0 left-0 w-[7%] bg-[linear-gradient(90deg,rgba(255,255,255,0.08),rgba(0,0,0,0.5)_60%,transparent)]" />
            {/* Reflet */}
            <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.07)_48%,transparent_60%)]" />

            <div className="relative flex h-full flex-col items-center px-[9%] pb-[8%] pt-[9%] text-center">
              <p
                className="label-text text-[#d9b478]"
                style={{ fontSize: Math.max(8, w * 0.034) }}
              >
                E-book · Programme complet
              </p>
              <div className="relative mt-[4%] w-[86%] flex-1">
                <Image
                  src={`${bp}/brand/logo-detoure.webp`}
                  alt=""
                  fill
                  sizes="300px"
                  className="object-contain"
                />
              </div>
              <p
                className="display-text text-white"
                style={{ fontSize: w * 0.085, lineHeight: 1.05 }}
              >
                Le Programme
              </p>
              <p
                className="mt-[3%] text-[#e6cfa3]/85"
                style={{ fontSize: Math.max(8, w * 0.038) }}
              >
                {site.ebook.subtitle}
              </p>
            </div>
          </div>

          {/* Tranche des pages */}
          <div
            className="absolute right-0 top-[1.5%] bottom-[1.5%] bg-[repeating-linear-gradient(90deg,#f3efe6_0px,#f3efe6_2px,#ddd6c8_2px,#ddd6c8_3px)]"
            style={{
              width: t,
              transform: `translateX(${t / 2}px) rotateY(90deg)`,
            }}
          />

          {/* Dos de couverture */}
          <div
            className="absolute inset-0 rounded-l-md bg-[#0b0a08]"
            style={{ transform: `translateZ(-${t / 2}px)` }}
          />
        </div>
      </div>

      {/* Ombre au sol */}
      <div
        className="absolute bottom-0 left-1/2 h-6 -translate-x-1/2 rounded-[50%] bg-black/45 blur-xl"
        style={{ width: w * 0.85 }}
      />
    </div>
  );
}
