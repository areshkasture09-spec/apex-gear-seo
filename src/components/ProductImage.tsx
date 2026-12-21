import { useState } from 'react';
import { Gauge } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function ProductImage({ src, alt, title, className = '' }: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-container-high dark:from-dark-surface-container-low dark:via-dark-surface-container dark:to-dark-surface-container-high p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Gauge className="h-7 w-7 text-light-primary/70 dark:text-dark-primary/70" aria-hidden="true" />
        <span className="max-w-[20ch] font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
