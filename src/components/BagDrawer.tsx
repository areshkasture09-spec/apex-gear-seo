import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatInr, type Product } from '../data/products';
import { ProductImage } from './ProductImage';

export interface BagItem {
  product: Product;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearBag: () => void;
}

const FREE_SHIPPING_THRESHOLD = 5000;

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [orderRef, setOrderRef] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setOrderRef(null);
      return;
    }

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
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.priceInr * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    const code = `AG-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(code);
    onClearBag();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
      className="animate-backdrop-fade fixed inset-0 z-50 flex justify-end bg-light-surface/75 dark:bg-dark-surface/75 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-drawer-enter flex h-full w-full max-w-md flex-col border-l border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-light-outline-variant dark:border-dark-outline-variant px-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <ShoppingBag
              className="h-5 w-5 text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            />
            <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Your Bag
            </h2>
            {totalCount > 0 && (
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                ({totalCount})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-lg">
          {orderRef ? (
            <div className="flex flex-col items-center gap-gutter-md rounded-md border border-light-primary/40 dark:border-dark-primary/40 bg-light-surface-container dark:bg-dark-surface-container p-gutter-xl text-center">
              <CheckCircle2
                className="h-10 w-10 text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Order Request Reserved
                </h3>
                <p className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                  Reference {orderRef}
                </p>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Your gear selection has been logged with GST invoicing details. Our dispatch team
                will confirm fitment and delivery slot via support@apexgear.in.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-gutter-sm inline-flex cursor-pointer items-center justify-center rounded bg-light-primary-container dark:bg-dark-primary-container px-gutter-lg py-2.5 font-body text-label-lg text-light-on-primary-container dark:text-dark-on-primary-container hover:opacity-90"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-gutter-md text-center">
              <ShoppingBag
                className="h-10 w-10 text-light-on-surface-variant/60 dark:text-dark-on-surface-variant/60"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Your bag is empty
                </h3>
                <p className="max-w-[28ch] font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Explore the catalogue and add detailing kits, dash cams, or performance hardware.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center justify-center rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container px-gutter-lg py-2 font-body text-label-lg text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary"
              >
                Browse Gear
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {qualifiesFreeShipping
                  ? 'Free pan-India shipping unlocked.'
                  : `Add ${formatInr(remainingForFreeShipping)} more for free pan-India shipping.`}
              </p>

              <ul className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-y border-light-outline-variant dark:border-dark-outline-variant">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-gutter-md py-gutter-md">
                    <div className="h-16 w-24 shrink-0 overflow-hidden rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container">
                      <ProductImage
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        title={product.title}
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-gutter-xs">
                      <div className="flex items-start justify-between gap-gutter-sm">
                        <h3 className="truncate font-body text-title-md text-light-on-surface dark:text-dark-on-surface">
                          {product.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.title}`}
                          className="shrink-0 cursor-pointer rounded-sm p-1 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {product.category}
                      </span>
                      <div className="mt-1 flex items-center justify-between gap-gutter-sm">
                        <div className="inline-flex items-center rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, -1)}
                            aria-label={`Decrease quantity of ${product.title}`}
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center font-mono text-label-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            aria-label={`Increase quantity of ${product.title}`}
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-mono text-mono-sm font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                          {formatInr(product.priceInr * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {items.length > 0 && !orderRef && (
          <div className="shrink-0 border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container p-gutter-lg">
            <div className="mb-gutter-xs flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Shipping
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {qualifiesFreeShipping ? 'Free' : '₹199'}
              </span>
            </div>
            <div className="mb-gutter-md flex items-center justify-between">
              <span className="font-body text-title-md text-light-on-surface dark:text-dark-on-surface">
                Total (incl. GST)
              </span>
              <span className="font-mono text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {formatInr(subtotal + (qualifiesFreeShipping ? 0 : 199))}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full cursor-pointer rounded bg-light-primary-container dark:bg-dark-primary-container px-gutter-lg py-3 font-body text-label-lg text-light-on-primary-container dark:text-dark-on-primary-container transition-opacity duration-100 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              Reserve Order Request
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
