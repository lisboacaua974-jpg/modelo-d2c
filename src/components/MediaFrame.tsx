import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  caption,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#241242] border border-white/15 ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <div className="w-full h-full min-h-[200px] flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-[#241242] to-[#140826] text-center">
          <ImageOff className="w-8 h-8 text-[#C4B5FD]" aria-hidden="true" />
          <p className="text-sm font-medium text-[#DDD6FE] max-w-xs">{alt}</p>
        </div>
      )}
      {caption && (
        <figcaption className="px-4 py-2.5 bg-[#130724]/90 border-t border-white/10 text-xs text-[#DDD6FE] font-medium">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
