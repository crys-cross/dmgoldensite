export type AccentParts = { lead: string; accent: string; tail: string };

/** Renders `lead` + gold-foil `accent` + `tail`; `breakBefore` puts the accent on its own line. */
export function Accent({ parts, breakBefore = false }: { parts: AccentParts; breakBefore?: boolean }) {
  return (
    <>
      {parts.lead}
      {breakBefore && parts.lead && <br />}
      <span className="foil font-semibold italic">{parts.accent}</span>
      {parts.tail}
    </>
  );
}
