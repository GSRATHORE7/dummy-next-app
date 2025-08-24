'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ProductImageProps {
    src: string | null;
    alt: string;
    className?: string;
    fallbackSrc?: string;
}

export default function ProductImage({
    src,
    alt,
    className,
    fallbackSrc = '/placeholder-image.jpg'
}: ProductImageProps) {
    const [imgSrc, setImgSrc] = useState<string>(src || fallbackSrc);
    const [hasError, setHasError] = useState(false);

    const handleError = () => {
        if (!hasError) {
            setHasError(true);
            setImgSrc(fallbackSrc);
        }
    };

    const handleLoad = () => {
        setHasError(false);
    };

    return (
        <Image
            src={imgSrc}
            alt={alt}
            width={400}
            height={192}
            className={cn(
                'w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300',
                className
            )}
            onError={handleError}
            onLoad={handleLoad}
        />
    );
}
