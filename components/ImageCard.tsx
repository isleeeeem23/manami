
import React from 'react';
import type { GeneratedImage } from '../types';
import { useLocalization } from '../context/LocalizationContext';

interface ImageCardProps {
    image: GeneratedImage;
    onDownload: (base64: string) => void;
    style?: React.CSSProperties;
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const ImageCard: React.FC<ImageCardProps> = ({ image, onDownload, style }) => {
    const { t } = useLocalization();

    return (
        <div 
            className="group relative overflow-hidden rounded-lg shadow-lg bg-base-100 aspect-square transform transition-transform duration-300 hover:scale-105"
            style={style}
        >
            <img 
                src={`data:image/png;base64,${image.base64}`} 
                alt={image.prompt} 
                className="w-full h-full object-cover transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                    onClick={() => onDownload(image.base64)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-focus text-white font-semibold rounded-lg transition-colors"
                >
                    <DownloadIcon />
                    {t('download_button')}
                </button>
            </div>
        </div>
    );
};

export default ImageCard;
