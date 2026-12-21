import { useEffect } from 'react';
import { Check, ShoppingBag, X } from 'lucide-react';
import type { Product } from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  quantityInBag: number;
  onClose: () => void;
  onAddToBag: (product: Product) => void;
}

export function ProductModal({ product, quantityInBag, onClose, onAddToBag }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
      className="animate-backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-light-surface/80 dark:bg-dark-surface/80 p-gutter-md backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-surface-enter w-full max-w-lg overflow-hidden rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container"
      >
        <div className="relative aspect-[16/10] border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <ProductImage src={product.imageUrl} alt={product.imageAlt} title={product.title} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute right-3 top-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface transition-colors duration-100 ease-out hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-gutter-md p-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="self-start rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high px-2 py-0.5 font-mono text-label-sm text-light-primary dark:text-dark-primary">
              {product.category}
            </span>
            <h3
              id="modal-product-title"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              {product.title}
            </h3>
          </div>

          <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {product.spec}
          </p>

          <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
            {product.detail}
          </p>

          <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            18-month warranty · GST invoice included · Pan-India dispatch
          </p>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant pt-gutter-md">
            <span className="font-mono text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {product.priceDisplay}
            </span>

            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-high dark:bg-dark-surface-container-high px-gutter-md py-2.5 font-body text-label-lg text-light-on-surface dark:text-dark-on-surface transition-colors duration-100 ease-out hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                Close Preview
              </button>
              <button
                type="button"
                onClick={() => onAddToBag(product)}
                className="inline-flex cursor-pointer items-center justify-center gap-gutter-xs whitespace-nowrap rounded bg-light-primary-container dark:bg-dark-primary-container px-gutter-lg py-2.5 font-body text-label-lg text-light-on-primary-container dark:text-dark-on-primary-container transition-opacity duration-100 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                {quantityInBag > 0 ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Add Another ({quantityInBag})</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
