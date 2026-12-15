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
import logo from "@/assets/antefooter.webp";

const Index = () => (
  <div className="landing-shell min-h-screen">
    <Header />

    <main id="main-content">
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

      <section className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-6 flex justify-center">
          <img
            src={logo}
            alt="Luz de Rosa"
            className="h-96 md:h-[32rem] lg:h-[40rem] w-auto object-contain"
            loading="lazy"
          />
        </div>
      </section>
    </main>

    <Footer />
    <WhatsAppButton 
      number="5491125419191" 
      text="¡Hola! Estuve viendo su página web y me gustaría hacerles una consulta." 
    />
  </div>
);

export default Index;
