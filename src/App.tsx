import { useEffect, useMemo, useState } from 'react';
import {
  ALL_CATEGORY,
  CATEGORIES,
  PRODUCTS,
  type FilterCategory,
  type Product,
  type ProductCategory,
} from './data/products';
import { BagDrawer, type BagItem } from './components/BagDrawer';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';

const STORAGE_BAG_KEY = 'apex-gear-bag-v1';
const STORAGE_THEME_KEY = 'apex-gear-theme-v1';

function loadInitialBag(): BagItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_BAG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { id: string; quantity: number }[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product || !entry.quantity || entry.quantity < 1) return null;
        return { product, quantity: Math.floor(entry.quantity) };
      })
      .filter((item): item is BagItem => item !== null);
  } catch {
    return [];
  }
}

function loadInitialDark(): boolean {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'light') return false;
    return true;
  } catch {
    return true;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>(ALL_CATEGORY);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>(loadInitialBag);
  const [isDark, setIsDark] = useState<boolean>(loadInitialDark);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      const compact = bagItems.map((item) => ({ id: item.product.id, quantity: item.quantity }));
      localStorage.setItem(STORAGE_BAG_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === ALL_CATEGORY || product.category === activeCategory;
      const matchesQuery =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.spec.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const bagCount = useMemo(
    () => bagItems.reduce((total, item) => total + item.quantity, 0),
    [bagItems],
  );

  const selectedQuantity = useMemo(() => {
    if (!selectedProduct) return 0;
    return bagItems.find((item) => item.product.id === selectedProduct.id)?.quantity ?? 0;
  }, [bagItems, selectedProduct]);

  const handleAddToBag = (product: Product) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string) => {
    setBagItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const handleSearchSubmit = () => {
    const featured = document.getElementById('featured');
    featured?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setActiveCategory(ALL_CATEGORY);
    setSearchQuery('');
  };

  const handleFooterSelectCategory = (category: ProductCategory) => {
    setActiveCategory(category);
  };

  return (
    <div className="flex min-h-screen flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        <HeroSection totalProducts={PRODUCTS.length} />

        {/* Category Filter Row & Product Catalogue Grid */}
        <section
          id="featured"
          aria-labelledby="catalogue-heading"
          className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-gutter-md py-12 md:px-page-margin md:py-section"
        >
          <div id="categories" className="flex scroll-mt-20 flex-col gap-gutter-md">
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-md">
              <h2
                id="catalogue-heading"
                className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface"
              >
                Product Catalogue
              </h2>
              <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                Showing {filteredProducts.length} of {PRODUCTS.length} items
              </p>
            </div>

            {/* 5-Category Filter Row */}
            <div
              role="group"
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-gutter-sm"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(category.id)}
                    className={`inline-flex cursor-pointer items-center gap-gutter-xs whitespace-nowrap rounded border px-gutter-md py-2 font-body text-label-lg transition-colors duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                      isSelected
                        ? 'border-light-primary-container dark:border-dark-primary-container bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                        : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-gutter-md rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-xl text-center">
              <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                No matching gear found
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Try clearing your search query or switching back to All Gear.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex cursor-pointer items-center justify-center rounded bg-light-primary-container dark:bg-dark-primary-container px-gutter-md py-2 font-body text-label-lg text-light-on-primary-container dark:text-dark-on-primary-container hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        <FaqSection onSelectCategory={handleFooterSelectCategory} />
      </main>

      <Footer
        onSelectCategory={handleFooterSelectCategory}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <ProductModal
        product={selectedProduct}
        quantityInBag={selectedQuantity}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
