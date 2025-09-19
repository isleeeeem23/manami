
import React from 'react';
import type { GeneratedImage } from '../types';
import ImageCard from './ImageCard';

interface ImageGridProps {
    images: GeneratedImage[];
    onDownload: (base64: string) => void;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, onDownload }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 animate-fade-in">
            {images.map((image, index) => (
                <ImageCard 
                    key={image.id} 
                    image={image} 
                    onDownload={onDownload} 
                    style={{ animationDelay: `${index * 100}ms` }}
                />
            ))}
        </div>
    );
};

export default ImageGrid;
