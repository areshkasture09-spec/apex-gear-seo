import { ArrowDown } from 'lucide-react';

interface HeroSectionProps {
  totalProducts: number;
}

export function HeroSection({ totalProducts }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-gutter-xl px-gutter-md py-12 md:px-page-margin md:py-section lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-md lg:col-span-8">
          <h1
            id="hero-heading"
            className="font-headline text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance md:text-display-lg"
          >
            Precision Automotive Gear &amp; Accessories
          </h1>
          <p className="max-w-prose font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Engineered upgrades, heat-tested dash cams, and studio-grade detailing kits built for
            Indian roads—curated with exact hardware specs and transparent ₹ pricing.
          </p>
          <p className="max-w-prose font-body text-body-md text-light-on-surface-variant/85 dark:text-dark-on-surface-variant/85 text-pretty">
            Built for drivers searching for reliable automotive accessories India trusts—from
            carbon cold air intakes and silicone engine bay upgrades to flow-formed 18-inch alloy
            wheels, ceramic coatings, and OBD2 diagnostics shipped nationwide.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href="#featured"
              className="inline-flex items-center justify-center gap-gutter-sm whitespace-nowrap rounded bg-light-primary-container dark:bg-dark-primary-container px-gutter-lg py-3 font-body text-label-lg text-light-on-primary-container dark:text-dark-on-primary-container transition-opacity duration-100 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              <span>Browse Catalogue</span>
            </a>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {totalProducts} curated essentials • Pan-India dispatch
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant pt-gutter-lg lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-gutter-xl lg:pt-0">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
              18 Mo
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Hardware warranty
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              100%
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Fitment-verified specs
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
