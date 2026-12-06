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
        className={`flex flex-col items-center justify-center bg-[#141416] border border-[#F4F1EA]/10 text-[#A6A29A] p-6 text-center ${className}`}
      >
        <Scissors className="w-7 h-7 text-[#C6A46C] mb-3 stroke-[1.5]" aria-hidden="true" />
        <span className="font-display text-lg text-[#F4F1EA]">
          {fallbackTitle ?? 'УСТА · Бишкек'}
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
