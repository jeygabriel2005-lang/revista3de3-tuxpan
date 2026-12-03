import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Tuxpan, Veracruz',
  fallbackIcon = 'photo_camera',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-primary-container via-inverse-surface to-tertiary-container flex flex-col items-center justify-center p-4 text-center text-inverse-on-surface"
      >
        <span className="material-symbols-outlined text-secondary-container text-[32px] mb-2">
          {fallbackIcon}
        </span>
        <span className="font-headline-sm text-headline-sm text-on-primary">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
