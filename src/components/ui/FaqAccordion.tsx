import { faqs } from "../../content/faqs";
import { Icon } from "./Icon";

/**
 * Native <details> accordion: keyboard accessible without JavaScript.
 * The `name` attribute lets browsers keep only one answer open at a time.
 */
export function FaqAccordion() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white px-5 shadow-[0_1px_2px_rgba(23,23,23,0.03)] sm:px-7">
      {faqs.map((faq) => (
        <details key={faq.question} name="faq" className="faq-item border-b border-line last:border-b-0">
          <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-lg py-5">
            <span className="font-display text-base font-bold leading-snug tracking-[-0.015em] text-ink sm:text-lg">
              {faq.question}
            </span>
            <span
              aria-hidden="true"
              className="faq-chevron flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-canvas text-ink"
            >
              <Icon name="ChevronDown" className="h-4 w-4" strokeWidth={2} />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 pr-6 text-[0.95rem] leading-relaxed text-muted sm:pr-10 sm:text-base">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
