import { EVENT_DATA } from "@/lib/constants/event-data";

export default function WeddingPartySection() {
  return (
    <section id="party" aria-labelledby="party-heading" className="scroll-mt-8">
      <div className="mb-8 max-w-2xl border-b border-[var(--border-soft)] pb-5 sm:mb-10">
        <p className="text-sm font-medium text-[var(--accent)]">Người thân yêu</p>
        <h2
          id="party-heading"
          className="chapter-title mt-2 font-display-serif text-3xl sm:text-4xl"
        >
          {EVENT_DATA.copy.sections.partyTitle}
        </h2>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
          {EVENT_DATA.copy.sections.partyDescription}
        </p>
      </div>

      <ul className="grid gap-x-8 md:grid-cols-3">
        {EVENT_DATA.weddingParty.map((member) => (
          <li key={member.name} className="border-t border-[var(--border-soft)] py-5 sm:py-6">
            <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
              {member.role}
            </p>
            <h3 className="mt-2 font-display-serif text-2xl font-medium text-[var(--ink)]">
              {member.name}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              {member.duty}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
