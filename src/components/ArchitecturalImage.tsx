import { useState } from 'react';
import { FormaMonogram } from './FormaMonogram';

interface ArchitecturalImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  aspectClassName?: string;
  fallbackTitle?: string;
}

export function ArchitecturalImage({
  src,
  srcSet,
  sizes,
  width = 1200,
  height = 900,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  aspectClassName = 'aspect-[4/3]',
  fallbackTitle,
}: ArchitecturalImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#22211E]/8 ring-1 ring-inset ring-[#252522]/8 ${aspectClassName} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EDE8DF] via-[#E4DDD0] to-[#D6CCBC] p-6 text-center text-[#252522]"
        >
          <FormaMonogram className="h-9 w-9 text-[#8B7257]" />
          <p className="font-serif text-lg tracking-wide text-[#252522]">
            {fallbackTitle || alt}
          </p>
          <p className="text-xs text-[#57534B]">Illustrative Architectural Study</p>
        </div>
      )}
    </div>
  );
}
