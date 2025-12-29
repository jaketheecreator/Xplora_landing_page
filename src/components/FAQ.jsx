"use client";
import React, { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQItem = ({ question, answer, index, isVisible }) => {
    const [isOpen, setIsOpen] = useState(false);
    const delay = 300 + (index * 100);

    return (
        <div 
            className={`border-b border-white/10 transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            <button
                className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
            >
                <span className="text-lg font-medium text-white">{question}</span>
                <div className="transition-transform duration-300 ease-in-out">
                    {isOpen ? (
                        <Minus className="w-5 h-5 text-gray-500 transition-transform duration-300" />
                    ) : (
                        <Plus className="w-5 h-5 text-gray-500 transition-transform duration-300" />
                    )}
                </div>
            </button>
            <div 
                id={`faq-answer-${index}`}
                className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
                role="region"
                aria-hidden={!isOpen}
            >
                <div className="overflow-hidden">
                    <div className="pb-6 text-gray-400 leading-relaxed">
                        {answer}
                    </div>
                </div>
            </div>
        </div>
    );
};

const FAQ = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const faqs = [
        {
            id: 'handler-availability',
            question: "How do I know if a Handler is available in my desired location?",
            answer: "Our real-time map interface shows all active Handlers globally. You can filter by region, language, and rating to find the perfect match for your exploration needs instantly."
        },
        {
            id: 'sol-requirement',
            question: "Do I need to hold SOL to use the app?",
            answer: "Yes, XPLORA operates on the Solana blockchain for fast, secure, and low-fee transactions. You'll need a small amount of SOL to fund your wallet and pay for sessions."
        },
        {
            id: 'handler-earnings',
            question: "How much can I earn as a Handler?",
            answer: "Earnings vary based on demand, location, and your rating. Handlers set their own rates per minute, and high-quality streams often attract tips and repeat explorers."
        },
        {
            id: 'video-quality',
            question: "What happens if the video quality is poor or the connection drops?",
            answer: "We use smart contracts to hold funds in escrow during the session. If technical issues occur that are verified by our system, funds for the affected time are automatically returned to the Explorer."
        },
        {
            id: 'data-security',
            question: "Is my personal information and payment data secure?",
            answer: "Absolutely. XPLORA uses end-to-end encryption for all communications and transactions. Your wallet information is stored securely on the Solana blockchain, and we never store your private keys. All payments are processed through smart contracts for maximum security."
        },
        {
            id: 'platform-availability',
            question: "Can I use XPLORA on both iOS and Android devices?",
            answer: "Currently, XPLORA is available exclusively on iOS devices. You can download it from the App Store. We're working on bringing XPLORA to Android in the future, so stay tuned for updates!"
        }
    ];

    return (
        <section id="faq" className="py-24 bg-background scroll-mt-20">
            <div className="max-w-3xl mx-auto">
                <h2 className={`text-3xl md:text-5xl font-bold text-white text-center mb-12 transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                    Frequently Asked <br />
                    Questions
                </h2>
                <div className="space-y-2">
                    {faqs.map((faq, index) => (
                        <FAQItem 
                            key={faq.id} 
                            question={faq.question} 
                            answer={faq.answer} 
                            index={index}
                            isVisible={isVisible}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
