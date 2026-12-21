import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, type ProductCategory } from '../data/products';

interface FaqSectionProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export function FaqSection({ onSelectCategory }: FaqSectionProps) {
  const [openIds, setOpenIds] = useState<string[]>([FAQS[0].id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <section
      id="guides"
      aria-labelledby="guides-heading"
      className="scroll-mt-16 border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-gutter-xl px-gutter-md py-12 md:px-page-margin md:py-section lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-sm lg:col-span-4">
          <h2
            id="guides-heading"
            className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance"
          >
            Buying Guides &amp; FAQs
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Technical answers on heat resilience, fitment compatibility, and legal road upgrades
            before you order.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm lg:col-span-8">
          {FAQS.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className={`rounded-md border bg-light-surface-container dark:bg-dark-surface-container transition-colors duration-150 ease-out ${
                  isOpen
                    ? 'border-light-primary dark:border-dark-primary'
                    : 'border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              >
                <h2 className="m-0">
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="flex w-full cursor-pointer items-center justify-between gap-gutter-md rounded-md p-gutter-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                  >
                    <span className="font-body text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-light-primary dark:text-dark-primary transition-transform duration-200 ease-out ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h2>

                <div
                  id={`faq-panel-${faq.id}`}
                  hidden={!isOpen}
                  className="border-t border-light-outline-variant dark:border-dark-outline-variant px-gutter-lg pb-gutter-lg pt-0"
                >
                  <p className="pt-gutter-md font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {faq.answer}{' '}
                    <a
                      href="#featured"
                      onClick={() => onSelectCategory(faq.linkCategory)}
                      className="font-medium text-light-primary dark:text-dark-primary underline decoration-light-primary/40 dark:decoration-dark-primary/40 underline-offset-4 transition-colors duration-100 ease-out hover:decoration-light-primary dark:hover:decoration-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
                    >
                      {faq.linkLabel.charAt(0).toUpperCase() + faq.linkLabel.slice(1)}
                    </a>
                    .
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
