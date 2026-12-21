import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E9E9E9] text-[#5C5E62] p-6 text-center ${className}`}
      >
        <Scissors className="w-7 h-7 text-[#5C5E62] mb-3 stroke-[1.5]" aria-hidden="true" />
        <span className="font-display text-lg text-[#171A20]">
          {fallbackTitle ?? 'MEN SPACE'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
