
import React from 'react';
import { useLocalization } from '../context/LocalizationContext';

const Welcome: React.FC = () => {
    const { t } = useLocalization();

    return (
        <div className="max-w-2xl mx-auto mt-10 text-center p-8 bg-base-100 rounded-lg border border-gray-700 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-4">{t('welcome_title')}</h3>
            <p className="text-gray-400 mb-4">{t('welcome_p1')}</p>
            <p className="text-gray-400">{t('welcome_p2')}</p>
        </div>
    );
};

export default Welcome;
