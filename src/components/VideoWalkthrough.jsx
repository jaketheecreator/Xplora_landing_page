'use client';

import React, { useEffect, useState } from 'react';

const VideoWalkthrough = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section id="walkthrough" className="py-24 bg-background scroll-mt-20">
            <div className="max-w-[48.84rem] mx-auto">
                <div className={`relative aspect-video transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
                }`}>
                    {/* Glow effect behind */}
                    <div className="absolute inset-0 -z-10 rounded-3xl bg-white/10 blur-3xl scale-110"></div>
                    
                    {/* Video container */}
                    <div className="relative w-full h-full rounded-3xl overflow-hidden border-8 border-gray-900 bg-white/5">
                        <iframe
                            src="https://www.youtube.com/embed/N-OUW3hxE34?start=352&modestbranding=1&rel=0&showinfo=0"
                            title="Video Walkthrough"
                            className="absolute inset-0 w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VideoWalkthrough;


