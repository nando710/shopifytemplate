import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import BrandStories from '../components/BrandStories';
import BentoGrid from '../components/BentoGrid';
import FeaturedCollection from '../components/FeaturedCollection';
import ImageWithText from '../components/ImageWithText';
import SaleSection from '../components/SaleSection';
import BrandSpotlight from '../components/BrandSpotlight';
import NewArrivals from '../components/NewArrivals';
import FAQSection from '../components/FAQSection';
import InstagramFeed from '../components/InstagramFeed';
import SocialProof from '../components/SocialProof';
import Reveal from '../components/ui/Reveal';

export default function HomePage() {
    return (
        <main>
            <HeroSection />

            <Reveal>
                <BrandStories />
            </Reveal>

            <Reveal>
                <BentoGrid />
            </Reveal>

            <Reveal>
                <FeaturedCollection />
            </Reveal>

            <Reveal>
                <ImageWithText />
            </Reveal>

            <Reveal>
                <NewArrivals />
            </Reveal>

            <Reveal>
                <SaleSection />
            </Reveal>

            <Reveal>
                <BrandSpotlight />
            </Reveal>

            <Reveal>
                <FAQSection />
            </Reveal>

            <Reveal>
                <InstagramFeed />
            </Reveal>

            <Reveal>
                <SocialProof />
            </Reveal>
        </main>
    );
}
