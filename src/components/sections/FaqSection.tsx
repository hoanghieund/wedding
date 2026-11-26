"use client";

import { useState } from "react";
import { EVENT_DATA } from "@/lib/constants/event-data";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-8">
      <div className="mb-6 border-b border-[var(--border-soft)] pb-5 sm:mb-8">
        <p className="text-sm font-medium text-[var(--accent)]">Hỏi đáp</p>
        <h2
          id="faq-heading"
          className="chapter-title mt-2 font-display-serif text-3xl sm:text-4xl"
        >
          {EVENT_DATA.copy.sections.faqTitle}
        </h2>
      </div>

      {EVENT_DATA.faq.length === 0 ? (
        <p className="border-y border-dashed border-[var(--border-soft)] py-8 text-sm leading-6 text-[var(--muted)]">
          Câu hỏi thường gặp sẽ được cập nhật sớm.
        </p>
      ) : (
        <div className="divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
          {EVENT_DATA.faq.map((faq, index) => {
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;
            const isOpen = openIndex === index;

            return (
              <article key={faq.question}>
                <h3>
                  <button
                    id={questionId}
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="focus-ring-accent flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-[var(--ink)]"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true" className="font-mono text-xl text-[var(--accent)]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7"
                >
                  {faq.answer}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
