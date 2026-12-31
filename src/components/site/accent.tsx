export type AccentParts = { lead: string; accent: string; tail: string };

/** Renders `lead` + gold `accent` + `tail`; `breakBefore` puts the accent on its own line. `foil` is for the hero headline. */
export function Accent({ parts, breakBefore = false, foil = false }: { parts: AccentParts; breakBefore?: boolean; foil?: boolean }) {
  return (
    <>
      {parts.lead}
      {breakBefore && parts.lead && <br />}
      <span className={`accent font-semibold italic ${foil ? "foil" : "text-gold-300"}`}>{parts.accent}</span>
      {parts.tail}
    </>
  );
}
