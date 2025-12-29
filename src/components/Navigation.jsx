'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';

const Navigation = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const scrollToSection = useCallback((id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }, []);

    const handleReload = useCallback(() => {
        window.location.reload();
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}>
            <div className="max-w-7xl mx-auto px-[1.4rem] sm:px-[2.1rem] lg:px-[2.8rem]">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <button 
                        onClick={handleReload}
                        className="flex items-center cursor-pointer hover:opacity-80 transition-opacity"
                        aria-label="Reload page"
                    >
                        <Image 
                            src="/images/xplora_logo.png" 
                            alt="XPLORA Logo" 
                            width={96} 
                            height={32} 
                            className="h-6 md:h-8 w-auto"
                            priority
                        />
                    </button>

                    {/* Navigation Links */}
                    <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
                        <a 
                            href="#features" 
                            className="text-white text-sm font-medium hover:text-gray-300 transition-colors"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('features');
                            }}
                        >
                            Features
                        </a>
                        <a 
                            href="#built-for" 
                            className="text-white text-sm font-medium hover:text-gray-300 transition-colors"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('built-for');
                            }}
                        >
                            Built for
                        </a>
                        <a 
                            href="#walkthrough" 
                            className="text-white text-sm font-medium hover:text-gray-300 transition-colors"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('walkthrough');
                            }}
                        >
                            Walkthrough
                        </a>
                        <a 
                            href="#faq" 
                            className="text-white text-sm font-medium hover:text-gray-300 transition-colors"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('faq');
                            }}
                        >
                            FAQ
                        </a>
                    </nav>

                    {/* Download App Button */}
                    <button 
                        className="px-4 py-2 md:px-6 md:py-2.5 bg-white text-black rounded-full font-semibold text-sm md:text-base hover:bg-gray-200 transition-colors"
                        aria-label="Download XPLORA app"
                    >
                        Download App
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;

