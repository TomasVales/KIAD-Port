import React, { useState, lazy } from 'react';
import Logo from '/Logo.webp';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
const LanguageSelector = lazy(() => import('./LanguageSelector.jsx'));

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };
    const { t } = useLanguage();
    return (
        <header className='fixed w-full bg-gray-950/50 backdrop-blur-lg border-b border-white/10 shadow-lg z-50'>
            <div className='max-w-[90vw] mx-auto px-4'>
                <div className='flex justify-between items-center h-16'>
                    <a href="#home" className="flex items-center gap-3 group">
                        <div className="transition-all duration-500 group-hover:translate-x-0 group-hover:scale-75">
                            <img src={Logo} alt="Logo" className="w-10" loading='lazy' />
                        </div>
                        <span className="text-white font-semibold font-playfair text-2xl opacity-0 group-hover:opacity-100 -translate-x-6 group-hover:-translate-x-2 transition-all duration-500">
                            KIAD
                        </span>
                    </a>

                    <nav className="hidden md:flex items-center space-x-8" aria-label="Main navigation">
                    {['home', 'whoweare', 'services', 'portfolio', 'contact'].map((item) => (
                        <a
                        key={item}
                        href={`#${item}`}
                        className="text-[13px] lg:text-[18px] relative group text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950 rounded px-2 py-1"
                        >
                            {t(item)}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
                        </a>
                    ))}
                    <LanguageSelector />
                    </nav>
                    <div className="flex md:hidden">
                    <button
                    onClick={toggleMenu}
                    className="text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950 rounded p-1"
                    aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                    >
                        {menuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>

                    </div>
                </div>
            </div>
            {menuOpen && (
                <nav 
                    id="mobile-menu" 
                    className="md:hidden bg-gray-950/95 backdrop-blur-lg border-t border-white/10"
                    aria-label="Mobile navigation"
                >
                    <div className="flex flex-col items-center space-y-6 py-6">
                    {['home', 'whoweare', 'services', 'portfolio', 'contact'].map((item) => (
                    <a
                        key={item}
                        href={`#${item}`}
                        className="text-gray-300 hover:text-white transition-colors text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950 rounded px-3 py-2"
                        onClick={toggleMenu}
                    >
                        {t(item)}
                    </a>
                    ))}
                        <LanguageSelector />
                    </div>
                </nav>
            )}
        </header>
    )
}

export default Navbar;
