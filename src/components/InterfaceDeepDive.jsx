'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { TrendingUp, CheckCircle } from 'lucide-react';

const HandlerSection = ({ isVisible = false }) => {
    return (
        <div className="flex flex-col md:flex-row items-center gap-12 py-12">
            <div className="flex-1 space-y-4">
                <h3 
                    className={`text-3xl font-bold text-white tracking-wide transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                    }`}
                    style={{ transitionDelay: '300ms' }}
                >
                    On-site Handler
                </h3>
                <p 
                    className={`text-gray-400 text-lg transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                    }`}
                    style={{ transitionDelay: '400ms' }}
                >
                    We have the tools you need to optimize your time, manage task flow, and prove service quality, all in one place.
                </p>
                <div 
                    className={`border-t border-white/10 pt-6 space-y-4 transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                    }`}
                    style={{ transitionDelay: '450ms' }}
                >
                    <div 
                        className={`flex items-start gap-4 transition-all duration-700 ease-out ${
                            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                        }`}
                        style={{ transitionDelay: '500ms' }}
                    >
                        <div className="p-2 bg-white/10 rounded-full flex-shrink-0">
                            <TrendingUp className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-1">Data-Driven Earnings</h4>
                        </div>
                    </div>
                    <div 
                        className={`flex items-start gap-4 transition-all duration-700 ease-out ${
                            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                        }`}
                        style={{ transitionDelay: '600ms' }}
                    >
                        <div className="p-2 bg-white/10 rounded-full flex-shrink-0">
                            <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-1">Zero-Friction Acceptance</h4>
                        </div>
                    </div>
                </div>
                <button 
                    className={`mt-6 px-6 py-3 bg-white/5 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                    }`}
                    style={{ transitionDelay: '700ms' }}
                >
                    Get Started
                </button>
            </div>
            <div 
                className={`flex-1 w-full transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-8 scale-95'
                }`}
                style={{ transitionDelay: '500ms' }}
            >
                <div className="relative aspect-[3/4] min-h-[400px] rounded-3xl overflow-hidden bg-white/5 flex items-start justify-center pt-4">
                    <Image 
                        src="/images/Mockup.png" 
                        alt="Handler Interface" 
                        width={240} 
                        height={320}
                        className="w-[109%] h-[109%] object-contain transform translate-y-[10%]"
                    />
                </div>
            </div>
        </div>
    );
};

const ExplorerSection = ({ isVisible = false }) => {
    return (
        <div className="flex flex-col md:flex-row-reverse items-center gap-12 py-12">
            <div className="flex-1 space-y-4">
                <h3 
                    className={`text-3xl font-bold text-white tracking-wide transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: '500ms' }}
                >
                    Remote Explorer
                </h3>
                <p 
                    className={`text-gray-400 text-lg transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: '600ms' }}
                >
                    From funding your request to directing the action live, Explorers experience is built for control and transparency.
                </p>
                <div 
                    className={`border-t border-white/10 pt-6 space-y-4 transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: '650ms' }}
                >
                    <div 
                        className={`flex items-start gap-4 transition-all duration-700 ease-out ${
                            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                        }`}
                        style={{ transitionDelay: '700ms' }}
                    >
                        <div className="p-2 bg-white/10 rounded-full flex-shrink-0">
                            <TrendingUp className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-1">Live Control</h4>
                        </div>
                    </div>
                    <div 
                        className={`flex items-start gap-4 transition-all duration-700 ease-out ${
                            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                        }`}
                        style={{ transitionDelay: '800ms' }}
                    >
                        <div className="p-2 bg-white/10 rounded-full flex-shrink-0">
                            <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-1">Cross-Wallet Compatibility</h4>
                        </div>
                    </div>
                </div>
                <button 
                    className={`mt-6 px-6 py-3 bg-white/5 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: '900ms' }}
                >
                    Get Started
                </button>
            </div>
            <div 
                className={`flex-1 w-full transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-8 scale-95'
                }`}
                style={{ transitionDelay: '700ms' }}
            >
                <div className="relative aspect-[3/4] min-h-[400px] rounded-3xl overflow-hidden bg-white/5 flex items-start justify-center pt-4">
                    <Image 
                        src="/images/Mockup.png" 
                        alt="Explorer Interface" 
                        width={240} 
                        height={320}
                        className="w-[109%] h-[109%] object-contain transform translate-y-[10%]"
                    />
                </div>
            </div>
        </div>
    );
};

const DeepDiveBlock = ({ title, items, imageText, reversed = false }) => (
    <div className={`flex flex-col ${reversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 py-12`}>
        <div className="flex-1 space-y-6">
            <h3 className="text-3xl font-bold text-white tracking-wide">{title}</h3>
            <ul className="space-y-4">
                {items.map((item, index) => (
                    <li key={`${title}-item-${index}`} className="flex items-start gap-3 text-gray-400">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
        <div className="flex-1 w-full">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 bg-white/5">
                <PlaceholderImage className="w-full h-full" text={imageText} />
            </div>
        </div>
    </div>
);

const InterfaceDeepDive = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section id="built-for" className="py-24 bg-background scroll-mt-20">
            <div className="max-w-[48.84rem] mx-auto">
                <div className="text-center mb-20">
                    <h2 className={`text-4xl md:text-6xl font-bold text-white mb-6 transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                        Built for Dual Success.
                    </h2>
                    <p className={`text-lg text-gray-400 max-w-3xl mx-auto transition-all duration-700 ease-out delay-150 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                        A seamless interface built to empower our Handler's business <br />
                        and guarantee the Explorer's remote experience.
                    </p>
                </div>

                <div className="space-y-12">
                    <HandlerSection isVisible={isVisible} />
                    <ExplorerSection isVisible={isVisible} />
                </div>
            </div>
        </section>
    );
};

export default InterfaceDeepDive;
