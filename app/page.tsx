'use client';

import React from 'react';
import NavBar from '@/components/NavBar/NavBar';
import Hero from '@/components/Hero/Hero';
import WhoWeAre from '@/components/WhoWeAre/WhoWeAre';
import Services from '@/components/Services/Services';
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs';
import Team from '@/components/Team/Team';
import Testimonials from '@/components/Testimonials/Testimonials';
import CTA from '@/components/CTA/CTA';
import Footer from '@/components/Footer/Footer';
import ScrollProgress from '@/components/Services/ScrollProgress/ScrollProgress';
import SmoothScroll from '@/components/SmoothScroll';
import PageTransition from '@/components/PageTransition';

export default function Home() {
  return (
    <SmoothScroll>
      <NavBar />
      <PageTransition>
        <div className="min-h-screen bg-white">
          <ScrollProgress />
          <main>
            <Hero />
            <WhoWeAre />
            <WhyChooseUs />
            <Services />
            <Team />
            <Testimonials />
            <CTA />
          </main>
          <Footer />
        </div>
      </PageTransition>
    </SmoothScroll>
  );
}
