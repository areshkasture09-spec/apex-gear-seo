import { useState, type FormEvent } from 'react';
import { Gauge, Menu, Search, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home', primary: true },
  { href: '#categories', label: 'Categories', primary: false },
  { href: '#featured', label: 'Featured', primary: false },
  { href: '#guides', label: 'Guides', primary: false },
];

export function Header({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  bagCount,
  onOpenBag,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-gutter-md px-gutter-md md:px-page-margin">
        {/* Brand Logo */}
        <a
          href="#home"
          className="inline-flex shrink-0 items-center gap-gutter-sm rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container">
            <Gauge className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-headline text-title-lg tracking-tight text-light-on-surface dark:text-dark-on-surface">
            Apex Gear
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-gutter-lg lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`shrink-0 whitespace-nowrap font-body text-label-lg transition-colors duration-100 ease-out hover:text-light-primary dark:hover:text-dark-primary ${
                link.primary
                  ? 'text-light-on-surface dark:text-dark-on-surface'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Search Bar + Bag Trigger + Mobile Menu Button */}
        <div className="flex flex-1 items-center justify-end gap-gutter-sm max-w-sm lg:max-w-xs">
          <form
            onSubmit={handleSubmit}
            role="search"
            className="relative flex w-full items-center rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container transition-colors duration-100 ease-out focus-within:border-light-primary dark:focus-within:border-dark-primary"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search automotive gear"
              placeholder="Search gear or specs..."
              className="w-full border-0 bg-transparent py-1.5 pl-gutter-md pr-9 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-1.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag${bagCount > 0 ? `, ${bagCount} items` : ''}`}
            className="relative inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface transition-colors duration-100 ease-out hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {bagCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 inline-flex min-w-[18px] items-center justify-center rounded-sm bg-light-primary-container dark:bg-dark-primary-container px-1 font-mono text-[11px] font-semibold leading-4 text-light-on-primary-container dark:text-dark-on-primary-container tabular-nums">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low px-gutter-md py-gutter-md lg:hidden"
        >
          <div className="flex flex-col gap-gutter-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-1.5 font-body text-label-lg ${
                  link.primary
                    ? 'text-light-on-surface dark:text-dark-on-surface'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
