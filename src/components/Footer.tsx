import { useState, type FormEvent } from 'react';
import { Gauge, Mail, Moon, Sun } from 'lucide-react';
import { CATEGORY_NAMES, type ProductCategory } from '../data/products';

interface FooterProps {
  onSelectCategory: (category: ProductCategory) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Footer({ onSelectCategory, isDark, onToggleTheme }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-gutter-xl px-gutter-md py-12 md:grid-cols-12 md:px-page-margin">
        {/* Brand & Contact Email */}
        <div className="flex flex-col gap-gutter-md md:col-span-4">
          <div className="inline-flex items-center gap-gutter-sm">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container">
              <Gauge className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Apex Gear
            </span>
          </div>
          <p className="max-w-prose font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Precision automotive accessories, dash cams, and performance hardware for enthusiasts and
            daily drivers across India.
          </p>
          <a
            href="mailto:support@apexgear.in"
            className="inline-flex items-center gap-gutter-xs self-start font-mono text-mono-sm text-light-primary dark:text-dark-primary hover:underline"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>support@apexgear.in</span>
          </a>
        </div>

        {/* Category Links */}
        <div className="flex flex-col gap-gutter-sm md:col-span-4">
          <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
            Categories
          </h3>
          <ul className="flex flex-col gap-gutter-xs">
            {CATEGORY_NAMES.map((category) => (
              <li key={category}>
                <a
                  href="#featured"
                  onClick={() => onSelectCategory(category)}
                  className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors duration-100 ease-out hover:text-light-primary dark:hover:text-dark-primary"
                >
                  {category}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="flex flex-col gap-gutter-sm md:col-span-4">
          <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
            Pit Lane Dispatch
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Get restock alerts on 4K dash cams, dyno-tested intakes, and seasonal detailing kits.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm pt-gutter-xs sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              aria-label="Email address for newsletter"
              placeholder="driver@domain.in"
              className="flex-1 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container px-gutter-md py-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-light-primary dark:focus:border-dark-primary focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded bg-light-primary-container dark:bg-dark-primary-container px-gutter-md py-2 font-body text-label-lg text-light-on-primary-container dark:text-dark-on-primary-container transition-opacity duration-100 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p className="font-mono text-label-sm text-light-primary dark:text-dark-primary" role="status">
              Subscribed to Pit Lane Dispatch.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-light-outline-variant dark:border-dark-outline-variant">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-gutter-md px-gutter-md py-gutter-md md:px-page-margin">
          <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            © 2026 Apex Gear India. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              GST Invoice Available • Pan-India Shipping
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container px-2.5 py-1 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors duration-100 ease-out hover:border-light-primary dark:hover:border-dark-primary hover:text-light-on-surface dark:hover:text-dark-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
