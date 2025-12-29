'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

const TransparencySection = () => {
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(2); // Start at center mockup
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);
    const [isMobile, setIsMobile] = useState(() => {
        if (typeof window !== 'undefined') {
            return window.innerWidth < 768;
        }
        return false;
    });
    const [isMounted, setIsMounted] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        setIsMounted(true);
        let resizeTimer;
        
        const checkMobile = () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                setIsMobile(window.innerWidth < 768);
            }, 150);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile, { passive: true });
        
        // Scroll to center phone on mobile mount
        if (containerRef.current && window.innerWidth < 768) {
            const phoneWidth = 272; // 256px + 16px gap
            containerRef.current.scrollLeft = currentIndex * phoneWidth;
        }
        
        return () => {
            window.removeEventListener('resize', checkMobile);
            clearTimeout(resizeTimer);
        };
    }, [currentIndex]);
    
    const mockups = [
        { src: '/images/my_tours.png', alt: 'Tours/Tasks List' },
        { src: '/images/my_wallet.png', alt: 'Wallet Screen' },
        { src: '/images/live_tour_new.png', alt: 'Live Stream Interface', isCenter: true },
        { src: '/images/my_analytics.png.png', alt: 'Analytics' },
        { src: '/images/my_chats.png', alt: 'Messaging' },
    ];

    // Minimum swipe distance (in px)
    const minSwipeDistance = 50;

    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe && currentIndex < mockups.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
        if (isRightSwipe && currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const getMockupStyle = (index) => {
        // Mobile: center the current index (only after mount to prevent flash)
        if (isMounted && isMobile) {
            return {
                opacity: index === currentIndex ? 1 : 0.6,
            };
        }

        // Desktop: hover effects
        if (hoveredIndex === null) {
            return {
                transform: 'scale(1)',
                opacity: 1,
            };
        }

        if (hoveredIndex === index) {
            return {
                transform: 'scale(1.2)',
                opacity: 1,
            };
        }

        // Calculate distance (number of mockups away)
        const distance = Math.abs(index - hoveredIndex);
        
        // Distance-based intensity: closer = more effect
        // Max distance is 4 (0 to 4), so we normalize
        const maxDistance = mockups.length - 1;
        const intensity = 1 - (distance / maxDistance); // 1 for adjacent, 0 for farthest
        
        // Move away: translate based on position relative to hovered
        const direction = index < hoveredIndex ? -1 : 1;
        const translateX = direction * intensity * 20; // Max 20px movement
        const translateY = intensity * 10; // Slight downward movement
        
        // Fade out: opacity based on distance
        const opacity = 0.3 + (1 - intensity) * 0.4; // Range from 0.3 (farthest) to 0.7 (adjacent)
        
        // Scale down slightly
        const scale = 1 - (intensity * 0.1); // Scale down by up to 10%

        return {
            transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
            opacity: opacity,
        };
    };

    return (
        <section className="py-24 bg-background overflow-visible">
            <div className="max-w-7xl mx-auto text-center">
                <div className="max-w-3xl mx-auto mb-16 space-y-6">
                    <h2 className="text-3xl md:text-5xl font-bold text-white">Trust Is Built On Real-Time Transparency.</h2>
                    <p className="text-gray-400 leading-relaxed">
                    Remote Explorers get verifiable quality while <br />
                    On-site Handlers receive reliable payout confirmations.
                    </p>
                </div>
            </div>

            {/* Phones section - breaks out of container */}
            <div className="relative mt-12 -mx-[1.4rem] sm:-mx-[2.1rem] lg:-mx-[2.8rem] pb-0" style={{ paddingTop: '3.2rem' }}>
                {/* Dark overlay gradients on left and right edges */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background via-background/80 to-transparent z-20 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background via-background/80 to-transparent z-20 pointer-events-none"></div>
                
                <div 
                    ref={containerRef}
                    className="flex items-center justify-center gap-4 md:gap-6 overflow-x-auto md:overflow-visible px-4 scroll-smooth snap-x snap-mandatory md:snap-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                    style={isMounted && isMobile ? {
                        scrollBehavior: 'smooth'
                    } : {}}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                    onScroll={isMobile ? (e) => {
                        const scrollLeft = e.target.scrollLeft;
                        const phoneWidth = 272; // 256px + 16px gap
                        const newIndex = Math.round(scrollLeft / phoneWidth);
                        if (newIndex !== currentIndex && newIndex >= 0 && newIndex < mockups.length) {
                            setCurrentIndex(newIndex);
                        }
                    } : undefined}
                >
                    {mockups.map((mockup, index) => (
                        <div
                            key={`${mockup.src}-${index}`}
                            className={`relative flex-shrink-0 w-64 aspect-[9/19] rounded-[2.5rem] border-4 border-gray-800 overflow-hidden shadow-2xl bg-black cursor-pointer transition-all duration-300 origin-center snap-center ${
                                mockup.isCenter ? 'shadow-accent/10 z-10' : 'z-0'
                            } ${hoveredIndex === index ? 'z-30' : hoveredIndex !== null ? 'z-0' : ''}`}
                            style={getMockupStyle(index)}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <Image 
                                src={mockup.src} 
                                alt={mockup.alt} 
                                fill
                                className="object-cover"
                            />
                        </div>
                    ))}
                </div>
                
                {/* Mobile swipe indicators */}
                <div className="md:hidden flex justify-center gap-2 mt-6">
                    {mockups.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`h-2 rounded-full transition-all duration-300 ${
                                index === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/40'
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TransparencySection;
