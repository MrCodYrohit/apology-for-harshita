import { useState } from 'react';
import { Feather } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  figureLabel: string;
  caption: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  figureLabel,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[#DDE2EA] bg-[#EEF1F5] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EEF1F5] to-[#E3E8F0] p-6 text-center">
            <Feather className="mb-3 h-7 w-7 text-[#1E3A68]/60" aria-hidden="true" />
            <p className="font-serif text-base text-[#161B22]">{figureLabel}</p>
            <p className="mt-1 max-w-xs text-xs text-[#545E6E]">{caption}</p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-x-2 text-xs text-[#545E6E]">
        <span className="font-medium text-[#161B22]">{figureLabel}</span>
        <span aria-hidden="true">·</span>
        <span className="font-serif italic">{caption}</span>
      </figcaption>
    </figure>
  );
}
