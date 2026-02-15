import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-auto max-w-[90vw]">
                <div className="bg-black/90 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3 flex items-center justify-center gap-4 shadow-sm min-w-[max-content]">

                    {/* Left Links */}
                    <div className="flex items-center gap-4">
                        <a href="#hire" className="nav-link-effect whitespace-nowrap">Hire</a>
                        <a href="#move" className="nav-link-effect whitespace-nowrap">Move</a>
                    </div>
                    {/* Centered Logo */}
                    <div className="flex justify-center">
                        <Link to="/" className="text-2xl font-sans tracking-tight text-white whitespace-nowrap px-2">
                            Ottobon
                        </Link>
                    </div>
                    {/* Right Menu */}
                    <div className="flex items-center gap-4">
                        <a href="#about" className="nav-link-effect whitespace-nowrap hidden md:block">About</a>
                        <a href="#contact" className="nav-link-effect whitespace-nowrap hidden md:block">Contact</a>
                        <button
                            onClick={() => setIsMenuOpen(true)}
                            className="p-1 text-white/70 hover:text-white transition-colors"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Full Screen Menu Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-[60] bg-brand-beige flex flex-col items-center justify-center animate-in slide-in-from-top-4 duration-300">
                    <button
                        onClick={() => setIsMenuOpen(false)}
                        className="absolute top-8 right-8 p-2 text-black/50 hover:text-black transition-colors"
                    >
                        <X className="w-8 h-8" />
                    </button>

                    <nav className="flex flex-col gap-6 text-center">
                        {['Hire', 'Move', 'About', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-4xl font-serif italic hover:text-brand-green transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item}
                            </a>
                        ))}
                    </nav>
                </div>
            )}
        </>
    );
};

export default Header;
