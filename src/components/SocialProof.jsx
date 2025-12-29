"use client";
import React from 'react';
import { CheckCircle, Star } from 'lucide-react';

const testimonials = [
    {
        name: "Sarah M.",
        review: "Blown away by the quality. Every session exceeds expectations.",
        verified: true
    },
    {
        name: "Alex K.",
        review: "Remarkable range of locations. Perfect for exploring different cultures.",
        verified: true
    },
    {
        name: "James L.",
        review: "Crystal clear streaming with minimal latency. Game-changing experience.",
        verified: true
    },
    {
        name: "Maya R.",
        review: "Real-time control is revolutionary. Solana payments are seamless.",
        verified: true
    },
    {
        name: "David T.",
        review: "Earning consistently. Analytics dashboard is incredibly helpful.",
        verified: true
    },
    {
        name: "Emma W.",
        review: "Cross-wallet compatibility is a game-changer. Best virtual travel platform.",
        verified: true
    },
    {
        name: "Michael C.",
        review: "Fair earnings, intuitive interface. Real-time interaction feels personal.",
        verified: true
    },
    {
        name: "Sophie B.",
        review: "Transparency features give me confidence. Secure payments every time.",
        verified: true
    }
];

const TestimonialCard = ({ name, review, verified }) => (
    <div className="flex-shrink-0 w-80 bg-white/5 rounded-2xl p-[1.215rem]">
        <div className="flex items-center gap-2 mb-2.5">
            <span className="text-white font-semibold">{name}</span>
            {verified && <CheckCircle className="w-4 h-4 text-green-500" fill="currentColor" />}
        </div>
        <div className="flex gap-1 mb-3.5">
            {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" />
            ))}
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">{review}</p>
    </div>
);

const SocialProof = () => {
    // Duplicate testimonials for seamless infinite scroll
    const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

    return (
        <section className="py-24 bg-background overflow-hidden">
            <div className="max-w-[48.84rem] mx-auto mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-white text-center">
                    What our customers <br />
                    are saying about us.
                </h2>
            </div>

            {/* First row - scrolls left */}
            <div className="relative mb-8">
                {/* Left fade overlay */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
                {/* Right fade overlay */}
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
                
                <div className="flex gap-6 animate-scroll-left">
                    {duplicatedTestimonials.map((testimonial, index) => (
                        <TestimonialCard key={`row1-${index}`} {...testimonial} />
                    ))}
                </div>
            </div>

            {/* Second row - scrolls right */}
            <div className="relative">
                {/* Left fade overlay */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
                {/* Right fade overlay */}
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
                
                <div className="flex gap-6 animate-scroll-right">
                    {duplicatedTestimonials.map((testimonial, index) => (
                        <TestimonialCard key={`row2-${index}`} {...testimonial} />
                    ))}
                </div>
            </div>

        </section>
    );
};

export default SocialProof;

