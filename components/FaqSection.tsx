"use client";

import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import FadeIn from "@/components/fade-in";
import { useTranslations } from "@/lib/i18n";

const FAQ_KEYS = ["q1", "q2", "q3", "q4", "q5", "q6"] as const;

export default function FaqSection() {
  const t = useTranslations("faq");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="mt-20"
    >
      <FadeIn className="text-center" delay={0.15}>
        <h2
          id="faq-heading"
          className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl"
        >
          {t("title")}
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
          {t("description")}
        </p>
      </FadeIn>

      <div className="mx-auto mt-10 max-w-3xl divide-y divide-border/70 rounded-2xl border border-border/70 bg-card/70 shadow-sm">
        {FAQ_KEYS.map((key, index) => {
          const isOpen = openIndex === index;
          const question = t(`${key}.question`);
          const answer = t(`${key}.answer`);
          const panelId = `faq-panel-${key}`;
          const buttonId = `faq-button-${key}`;

          return (
            <div key={key} className="px-5 py-4 sm:px-6">
              <h3 className="text-sm font-bold sm:text-base">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-1 text-left transition-colors hover:text-primary"
                >
                  <span>{question}</span>
                  <FiChevronDown
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="mt-3 pr-6 text-xs leading-relaxed text-muted-foreground sm:text-sm"
                >
                  {answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
