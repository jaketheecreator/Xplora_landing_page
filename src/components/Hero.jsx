'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const Hero = () => {
    const textSectionRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    // Text with line breaks preserved
    const textLines = [
        ["Imagine", "bridging", "🌉", "continents"],
        ["by", "directing", "a", "live", "camera", "🎥,"],
        ["anywhere", "on", "Earth", "🌍"],
        ["and", "instantly", "⚡", "earning", "💸"],
        ["to", "show", "a", "glimpse", "👀"],
        ["of", "your", "own", "view", "🎯."]
    ];
    
    // Flatten to get word index for opacity calculation
    const allWords = textLines.flat();

    useEffect(() => {
        let ticking = false;
        
        const handleScroll = () => {
            if (!textSectionRef.current) return;

            const element = textSectionRef.current;
            const rect = element.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            // Calculate when section enters viewport
            const elementTop = rect.top;
            
            // Start fading in when section is 50% visible
            const startFade = windowHeight * 0.5;
            const endFade = windowHeight * 0.1; // Fully visible when top is at 10% of viewport
            
            let progress = 0;
            
            if (elementTop < startFade && elementTop > endFade) {
                // Section is entering viewport - calculate progress
                progress = (startFade - elementTop) / (startFade - endFade);
                progress = Math.max(0, Math.min(1, progress)); // Clamp between 0 and 1
            } else if (elementTop <= endFade) {
                // Section is fully in view
                progress = 1;
            } else {
                // Section hasn't entered yet
                progress = 0;
            }
            
            setScrollProgress(progress);
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(handleScroll);
                ticking = true;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        handleScroll(); // Initial check

        return () => {
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    // Calculate opacity for each word based on its index
    const getWordOpacity = (index) => {
        const totalWords = allWords.length;
        // Calculate how much of the scroll progress this word should have
        // Each word gets a portion: word 0 starts at 0, word 1 starts at 1/totalWords, etc.
        const wordStartProgress = index / totalWords;
        const wordEndProgress = (index + 1) / totalWords;
        
        // Calculate opacity based on scroll progress relative to this word's range
        let opacity = 0.3; // Start grey
        
        if (scrollProgress >= wordEndProgress) {
            // Word is fully visible
            opacity = 1;
        } else if (scrollProgress > wordStartProgress) {
            // Word is in transition - interpolate between grey and white
            const wordLocalProgress = (scrollProgress - wordStartProgress) / (wordEndProgress - wordStartProgress);
            opacity = 0.3 + (wordLocalProgress * 0.7);
        }
        // else: word hasn't started fading in yet, stays at 0.3
        
        return opacity;
    };

    return (
        <>
            <section className="relative min-h-screen flex flex-col items-center justify-center text-center pt-16 pb-12 md:pt-32 md:pb-20 overflow-hidden -mx-[1.4rem] sm:-mx-[2.1rem] lg:-mx-[2.8rem]">
                {/* Background Image */}
                <div className="absolute inset-0 z-0 w-full">
                    <Image 
                        src="/images/hero_image.png" 
                        alt="Hero Background" 
                        fill
                        className="object-cover w-full h-full"
                        priority
                    />
                </div>
                
                {/* Background Overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-black/50 to-background" />

                {/* Content */}
                <div className="relative z-20 max-w-4xl mx-auto flex flex-col items-center gap-4 md:gap-6">
                    {/* Headline */}
                    <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-white transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                        Experience Anything, Anywhere...
                    </h1>

                    {/* Sub-headline */}
                    <p className={`text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto transition-all duration-700 ease-out delay-150 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                        The first two-sided global marketplace, <br></br>
                        for on-demand, real-time virtual tours.
                    </p>

                    {/* App Store Button */}
                    <button className={`mt-2 md:mt-4 px-6 py-3 bg-white text-black rounded-full font-semibold text-base hover:bg-gray-100 transition-all duration-700 ease-out delay-300 flex items-center gap-2 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                        </svg>
                        App Store
                    </button>

                    {/* Video Embed */}
                    <div className={`mt-6 md:mt-12 relative w-64 md:w-80 aspect-[9/19] transition-all duration-700 ease-out delay-500 ${
                        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
                    }`}>
                        {/* Glow effect behind */}
                        <div className="absolute inset-0 -z-10 rounded-[3rem] bg-white/10 blur-3xl scale-110"></div>
                        
                        {/* Video container */}
                        <div className="relative w-full h-full rounded-[3rem] border-8 border-gray-900 overflow-hidden shadow-2xl bg-black">
                            <iframe
                                src="https://www.youtube.com/embed/q1NrZ2_FKpE?autoplay=1&loop=1&mute=1&controls=0&modestbranding=1&playsinline=1&rel=0&showinfo=0&playlist=q1NrZ2_FKpE"
                                title="XPLORA App Demo"
                                className="absolute inset-0 w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                style={{ borderRadius: '3rem' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom Text Section */}
            <section ref={textSectionRef} className="py-12 text-center">
                <p className="text-4xl md:text-5xl font-bold max-w-4xl mx-auto leading-[1.375]">
                    {textLines.map((line, lineIndex) => {
                        let wordIndex = 0;
                        // Calculate starting index for this line
                        for (let i = 0; i < lineIndex; i++) {
                            wordIndex += textLines[i].length;
                        }
                        
                        return (
                            <React.Fragment key={lineIndex}>
                                {line.map((word, wordInLineIndex) => {
                                    const globalIndex = wordIndex + wordInLineIndex;
                                    const opacity = getWordOpacity(globalIndex);
                                    
                                    return (
                                        <React.Fragment key={globalIndex}>
                                            <span
                                                className="inline-block transition-opacity duration-100"
                                                style={{
                                                    color: `rgba(255, 255, 255, ${opacity})`,
                                                    opacity: opacity
                                                }}
                                            >
                                                {word}
                                            </span>
                                            {wordInLineIndex < line.length - 1 && ' '}
                                        </React.Fragment>
                                    );
                                })}
                                {lineIndex < textLines.length - 1 && <br />}
                            </React.Fragment>
                        );
                    })}
                </p>
            </section>
        </>
    );
};

export default Hero;
