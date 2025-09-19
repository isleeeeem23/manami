
import React, { useState, useCallback } from 'react';
import { generateDreamImages } from './services/geminiService';
import { downloadImage } from './lib/fileUtils';
import type { GeneratedImage, Language } from './types';
import { LocalizationProvider, useLocalization } from './context/LocalizationContext';
import LanguageSwitcher from './components/LanguageSwitcher';
import PromptForm from './components/PromptForm';
import ImageGrid from './components/ImageGrid';
import Logo from './components/Logo';
import Welcome from './components/Welcome';
import Footer from './components/Footer';

const AppContent: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [images, setImages] = useState<GeneratedImage[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const { t, lang } = useLocalization();

    const handleGenerate = useCallback(async () => {
        if (!prompt.trim()) {
            setError(t('error_empty_prompt'));
            return;
        }
        setIsLoading(true);
        setError(null);
        setImages([]);

        try {
            const imageResults = await generateDreamImages(prompt);
            setImages(imageResults.map(base64 => ({
                id: crypto.randomUUID(),
                base64,
                prompt,
            })));
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : t('error_generation_failed'));
        } finally {
            setIsLoading(false);
        }
    }, [prompt, t]);
    
    const handleDownload = (base64: string) => {
        downloadImage(base64, 'manami-dream.png');
    };

    return (
        <div className={`min-h-screen bg-base-200 text-base-content font-sans transition-colors duration-300 ${lang === 'ar' ? 'rtl' : 'ltr'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <header className="py-4 px-6 md:px-12 flex justify-between items-center bg-base-200/80 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-700">
                <div className="flex items-center gap-3">
                    <Logo />
                    <h1 className="text-2xl font-bold text-white" style={{fontFamily: "'Playfair Display', serif"}}>Manami</h1>
                </div>
                <LanguageSwitcher />
            </header>

            <main className="container mx-auto p-4 md:p-8">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4" style={{fontFamily: "'Playfair Display', serif"}}>
                        {t('title')}
                    </h2>
                    <p className="text-lg md:text-xl text-gray-400 mb-8">
                        {t('subtitle')}
                    </p>
                </div>
                
                <PromptForm 
                    prompt={prompt} 
                    setPrompt={setPrompt} 
                    onGenerate={handleGenerate}
                    isLoading={isLoading}
                />

                {error && <div className="text-center my-4 text-red-400 bg-red-900/50 p-3 rounded-lg max-w-xl mx-auto">{error}</div>}

                {isLoading && (
                    <div className="text-center my-10">
                         <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                         <p className="mt-4 text-lg text-gray-300">{t('loading')}</p>
                    </div>
                )}
                
                {images.length > 0 && !isLoading && (
                    <ImageGrid images={images} onDownload={handleDownload} />
                )}

                {images.length === 0 && !isLoading && !error && (
                    <Welcome />
                )}
            </main>
            <Footer/>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <LocalizationProvider>
            <AppContent />
        </LocalizationProvider>
    );
};

export default App;
