'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const FinalCTA = () => {
    const [containerVisible, setContainerVisible] = useState(false);
    const [contentVisible, setContentVisible] = useState(false);

    useEffect(() => {
        setContainerVisible(true);
        // Animate content after container appears
        const timer = setTimeout(() => {
            setContentVisible(true);
        }, 400);
        
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="py-24 relative overflow-hidden bg-background">
            <div className="max-w-[48.84rem] mx-auto">
                {/* Rounded container with bg-white/5 fill */}
                <div 
                    className={`relative bg-white/5 rounded-3xl pt-14 px-7 pb-0 overflow-hidden transition-all duration-700 ease-out ${
                        containerVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
                    }`}
                >
                    {/* Subtle background pattern */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-white/5 blur-3xl"></div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 text-center space-y-3 pb-3.5">
                        <h2 
                            className={`text-3xl md:text-5xl font-bold text-white transition-all duration-700 ease-out ${
                                contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                        >
                            Your Global Journey <br />
                            Begins With a Download.
                        </h2>

                        <p 
                            className={`text-lg text-gray-500 max-w-2xl mx-auto transition-all duration-700 ease-out ${
                                contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                            style={{ transitionDelay: '150ms' }}
                        >
                            Don't just browse the world, <br />
                            experience it live. <br />
                            The next great mission is waiting.
                        </p>

                        {/* App Store Button - Solid white with dark text/logo */}
                        <div 
                            className="pt-2 transition-all duration-700 ease-out"
                            style={{ transitionDelay: '300ms' }}
                        >
                            <button 
                                className={`px-6 py-3 bg-white text-black rounded-full font-semibold text-base hover:bg-gray-100 transition-all duration-700 ease-out flex items-center gap-2 mx-auto ${
                                    contentVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
                                }`}
                            >
                                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                                </svg>
                                App Store
                            </button>
                        </div>
                    </div>

                    {/* Phone Preview - Cut more than half, fading into bottom of container */}
                    <div 
                        className={`relative flex justify-center mt-12 -mb-56 transition-all duration-700 ease-out ${
                            contentVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
                        }`}
                        style={{ transitionDelay: '450ms' }}
                    >
                        <div className="relative w-64 aspect-[9/19] rounded-[2.5rem] overflow-hidden shadow-2xl bg-black">
                            <Image 
                                src="/images/Mockup.png" 
                                alt="XPLORA App Mockup" 
                                width={256} 
                                height={512}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Fade gradient at bottom - matching container background */}
                        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent via-white/5 to-white/5 pointer-events-none"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
