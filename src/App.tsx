import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/sections/Hero';
import { Services, GlobalReach, WhyChooseUs } from '@/components/sections/Services';
import { TrackingShowcase, RatesAndTransit } from '@/components/sections/Tracking';
import { ShipNow } from '@/components/sections/ShipNow';
import {
  Testimonials,
  Locations,
  News,
  Faq,
  BusinessCTA,
  Contact,
} from '@/components/sections/Story';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <ShipNow />
        <TrackingShowcase />
        <RatesAndTransit />
        <GlobalReach />
        <WhyChooseUs />
        <BusinessCTA />
        <Locations />
        <Testimonials />
        <News />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
