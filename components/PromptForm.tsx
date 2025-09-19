
import React from 'react';
import { useLocalization } from '../context/LocalizationContext';

interface PromptFormProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

const PromptForm: React.FC<PromptFormProps> = ({ prompt, setPrompt, onGenerate, isLoading }) => {
    const { t } = useLocalization();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onGenerate();
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto mb-8">
            <div className="relative">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={t('prompt_placeholder')}
                    className="w-full h-32 p-4 pr-32 bg-base-100 border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-base-content resize-none"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="absolute top-1/2 -translate-y-1/2 right-4 rtl:right-auto rtl:left-4 h-12 px-6 bg-primary hover:bg-primary-focus text-white font-semibold rounded-lg transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            {t('generating_button')}
                        </>
                    ) : (
                        t('generate_button')
                    )}
                </button>
            </div>
        </form>
    );
};

export default PromptForm;
