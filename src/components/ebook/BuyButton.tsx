import { site } from "@/lib/site";

/**
 * Bouton d'achat — renvoie vers la plateforme de paiement configurée
 * (site.ebook.checkoutUrl). Sans lien configuré : état « bientôt
 * disponible », non cliquable (aucun faux tunnel d'achat).
 */
export function BuyButton({
  className = "",
  full = false,
}: {
  className?: string;
  full?: boolean;
}) {
  const { checkoutUrl } = site.ebook;
  const base = `group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-[0.95rem] font-semibold tracking-tight transition-all duration-300 ${
    full ? "w-full" : ""
  } ${className}`;

  if (!checkoutUrl) {
    return (
      <span
        aria-disabled="true"
        className={`${base} cursor-not-allowed border border-current/20 opacity-60`}
      >
        Bientôt disponible
      </span>
    );
  }

  return (
    <a
      href={checkoutUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-bronze text-white shadow-[0_10px_30px_rgba(165,121,59,0.35)] hover:-translate-y-0.5 hover:bg-bronze-deep active:scale-[0.98]`}
    >
      Obtenir le programme
      <span
        aria-hidden
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}
