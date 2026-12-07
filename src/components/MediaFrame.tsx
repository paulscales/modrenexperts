import { useState } from 'react';
import { Waves } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackTitle,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#0F1E2E] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <div className="w-full h-full min-h-[200px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B1622] via-[#12263A] to-[#0E7490]/40 text-white">
          <Waves className="w-8 h-8 text-[#38BDF8] mb-3 opacity-80" />
          <p className="font-display text-sm font-semibold tracking-tight text-white/90 max-w-xs text-balance">
            {fallbackTitle || alt}
          </p>
        </div>
      )}
    </div>
  );
}
