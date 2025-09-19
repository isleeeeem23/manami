
import React from 'react';
import { useLocalization } from '../context/LocalizationContext';

const Footer: React.FC = () => {
    const { t } = useLocalization();
    return (
        <footer className="text-center py-6 mt-12 border-t border-gray-800">
            <p className="text-gray-500 text-sm">{t('footer_text')} &copy; {new Date().getFullYear()}</p>
        </footer>
    );
};

export default Footer;
