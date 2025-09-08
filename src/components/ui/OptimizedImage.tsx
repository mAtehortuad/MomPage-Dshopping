import React, { useState } from 'react';
import { cn } from '@/utils/cn';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  aspectRatio?: 'square' | '4-3' | '3-4' | '16-9';
  fallbackText?: string;
  onLoad?: () => void;
  onError?: () => void;
}

export function OptimizedImage({
  src,
  alt,
  className,
  loading = 'lazy',
  aspectRatio,
  fallbackText = 'Imagen no disponible',
  onLoad,
  onError,
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const aspectClasses = {
    'square': 'aspect-square',
    '4-3': 'aspect-[4/3]',
    '3-4': 'aspect-[3/4]',
    '16-9': 'aspect-[16/9]',
  };

  const handleLoad = () => {
    setIsLoading(false);
    onLoad?.();
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
    onError?.();
  };

  const fallbackSvg = `data:image/svg+xml;base64,${btoa(`
    <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f5f5f5"/>
      <text x="50%" y="50%" font-family="Arial" font-size="16" fill="#999999" text-anchor="middle" dy=".3em">
        ${fallbackText}
      </text>
    </svg>
  `)}`;

  return (
    <div className={cn(
      'relative overflow-hidden bg-gray-100',
      aspectRatio && aspectClasses[aspectRatio],
      className
    )}>
      {isLoading && (
        <div className="absolute inset-0 loading-shimmer" />
      )}
      
      <img
        src={hasError ? fallbackSvg : src}
        alt={alt}
        loading={loading}
        className={cn(
          'w-full h-full object-cover transition-opacity duration-300',
          isLoading ? 'opacity-0' : 'opacity-100'
        )}
        onLoad={handleLoad}
        onError={handleError}
      />
    </div>
  );
}
