import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ProductSection from "@/components/ProductSection";
import MarqueeText from "@/components/MarqueeText";
import ProductsSection from "@/components/sections/ProductsSection";
import SweetTableBanner from "@/components/SweetTableBanner";
import PromoBanner from "@/components/PromoBanner";
import FlavorsSection from "@/components/FlavorsSection";
import OffersSection from "@/components/OffersSection";
import GallerySection from "@/components/GallerySection";
import CommunitySection from "@/components/SpecialProductSection";
import FAQSection from "@/components/FAQSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="landing-shell min-h-screen">
    <Header />

    <main id="main-content" tabIndex={-1}>
      <Hero />
      <ProductSection />
      <OffersSection />
      <AboutSection />
      <FlavorsSection />
      <SweetTableBanner />
      <ProductsSection />
      <PromoBanner />
      <GallerySection />
      <MarqueeText />
      <CommunitySection />
      <FAQSection />
    </main>

    <Footer />
    <WhatsAppButton />
  </div>
);

export default Index;
