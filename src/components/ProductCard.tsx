import type { Product } from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary">
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        aria-label={`View details for ${product.title}`}
        className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
      >
        <ProductImage
          src={product.imageUrl}
          alt={product.imageAlt}
          title={product.title}
          className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex flex-1 flex-col gap-gutter-md p-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="self-start rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high px-2 py-0.5 font-mono text-label-sm text-light-primary dark:text-dark-primary">
            {product.category}
          </span>
          <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
            {product.title}
          </h3>
        </div>

        <p
          title={product.spec}
          className="truncate font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
        >
          {product.spec}
        </p>

        <footer className="mt-auto flex items-center justify-between gap-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant pt-gutter-md">
          <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {product.priceDisplay}
          </span>
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            aria-label={`View details and specs for ${product.title} (${product.category})`}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-high dark:bg-dark-surface-container-high px-gutter-md py-2 font-body text-label-lg text-light-on-surface dark:text-dark-on-surface transition-colors duration-100 ease-out hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            View Details
          </button>
        </footer>
      </div>
    </article>
  );
}
