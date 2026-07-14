import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data/faq";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 bg-white scroll-mt-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center">
          <span className="uppercase tracking-[4px] text-widuri-700 font-semibold">
            FAQ
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Pertanyaan yang Sering Ditanyakan
          </h2>

          <p className="mt-5 text-ink-600 max-w-xl mx-auto">
            Beberapa hal yang paling sering ditanyakan sebelum berkunjung
            atau memesan paket di Widuri.
          </p>
        </div>

        <div className="mt-14 space-y-4">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            return (
              <div
                key={item.question}
                className="border border-cream-300 rounded-2xl overflow-hidden bg-cream-100"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-widuri-600"
                >
                  {item.question}
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-widuri-700 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div id={panelId} className="px-6 pb-6 text-ink-600 leading-7">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
