'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const Footer = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <footer className="bg-background py-12">
            <div className="max-w-[48.84rem] mx-auto">
                {/* Top row: Copyright and Navigation Links */}
                <div 
                    className={`flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                >
                    {/* Copyright - Left */}
                    <p className="text-gray-400 text-sm font-light">
                        ® 2025 Xplora. All Rights Reserved.
                    </p>
                    
                    {/* Navigation Links - Right */}
                    <div className="flex items-center gap-6 text-gray-400 text-sm font-light">
                        <a href="#" className="underline hover:text-white transition-colors">Contact</a>
                        <a href="#" className="underline hover:text-white transition-colors">Linkedin</a>
                        <a href="#" className="underline hover:text-white transition-colors">X</a>
                    </div>
                </div>

                {/* Bottom row: Logo */}
                <div 
                    className={`flex items-center w-full transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: '200ms' }}
                >
                    <Image 
                        src="/images/xplora_logo.png" 
                        alt="XPLORA Logo" 
                        width={781} 
                        height={260}
                        className="h-auto w-full"
                    />
                </div>
            </div>
        </footer>
    );
};

export default Footer;

