import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import InterfaceDeepDive from '@/components/InterfaceDeepDive';
import TransparencySection from '@/components/TransparencySection';
import VideoWalkthrough from '@/components/VideoWalkthrough';
import FAQ from '@/components/FAQ';
import SocialProof from '@/components/SocialProof';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <main className="min-h-screen bg-background text-foreground overflow-x-hidden px-[1.4rem] sm:px-[2.1rem] lg:px-[2.8rem]">
            <Navigation />
            <Hero />
            <Features />
            <InterfaceDeepDive />
            <TransparencySection />
            <VideoWalkthrough />
            <FAQ />
            <SocialProof />
            <FinalCTA />

            <Footer />
        </main>
    );
}
