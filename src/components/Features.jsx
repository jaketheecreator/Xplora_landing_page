'use client';

import React, { useEffect, useState } from 'react';
import { Smartphone, Search, Layers } from 'lucide-react';

const Features = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section id="features" className="py-24 bg-background scroll-mt-20">
            <div className="max-w-[48.84rem] mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <h2 className={`text-3xl md:text-5xl font-bold text-white transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                        Simple Features. <br />
                        Global Impact.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Top Large Card - Control your experience */}
                    <div className={`md:col-span-2 bg-white/5 rounded-3xl p-8 relative overflow-hidden min-h-[102.4px] transition-all duration-700 ease-out delay-150 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                        <div className="relative z-10 flex flex-col md:flex-row items-start gap-6">
                            <div className="flex-shrink-0">
                                <div className="p-3 bg-white/10 rounded-2xl">
                                    <Smartphone className="w-8 h-8 text-white" />
                                </div>
                            </div>
                            <div className="flex-1 text-left">
                                <h3 className="text-2xl md:text-3xl font-bold text-gray-200 mb-2 text-left">
                                    Control your experience
                                </h3>
                                <div className="space-y-3 text-gray-400 text-left">
                                    <p className="text-left">
                                        Explorers use live, encrypted chat to direct the action and choose their views. Handlers use the Analytics Dashboard to control their availability and maximize payout efficiency.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Left Card - Explore the world */}
                    <div className={`bg-white/5 rounded-3xl p-8 flex flex-col md:flex-row items-start gap-6 min-h-[128px] transition-all duration-700 ease-out delay-300 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                        <div className="flex-shrink-0">
                            <div className="p-3 bg-white/10 rounded-2xl">
                                <Search className="w-8 h-8 text-white" />
                            </div>
                        </div>
                        <div className="flex-1 text-left">
                            <h3 className="text-2xl font-bold text-gray-200 text-left mb-2">
                                Explore anywhere
                            </h3>
                            <p className="text-gray-400 text-left">
                                Find on-site handlers all over the world
                            </p>
                        </div>
                    </div>

                    {/* Bottom Right Card - Earn SOL rewards */}
                    <div className={`bg-white/5 rounded-3xl p-8 flex flex-col md:flex-row items-start gap-6 min-h-[128px] transition-all duration-700 ease-out delay-500 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                        <div className="flex-shrink-0">
                            <div className="p-3 bg-white/10 rounded-2xl">
                                <Layers className="w-8 h-8 text-white" />
                            </div>
                        </div>
                        <div className="flex-1 text-left">
                            <h3 className="text-2xl font-bold text-gray-200 text-left mb-2">
                                Earn SOL rewards
                            </h3>
                            <p className="text-gray-400 text-left">
                                Earn exclusive rewards in Solana ecosystem
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
