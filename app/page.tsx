'use client'
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import LogoTicker from '../components/LogoTicker';
import Stats from '../components/Stats';
import HowItWorks from '../components/HowItWorks';
import Features from '../components/Features';
import CompareTable from '../components/CompareTable';
import Testimonials from '../components/Testimonials';
import CtaSection from '../components/CtaSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LogoTicker />
        <Stats />
        <HowItWorks />
        <Features />
        <CompareTable />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
