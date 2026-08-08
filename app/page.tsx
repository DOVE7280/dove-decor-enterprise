import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import RoyalRecognition from "../components/RoyalRecognition";
import CommunityImpact from "../components/communityImpact";
import Artwork from "../components/Artwork";
import SignatureProjects from "../components/SignatureProjects";
import Stats from "../components/stats";
import Gallery from "../components/Gallery";
import AIStudio from "../components/AI Studio"
import GlobalVision from "../components/GlobalVision";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import OurProcess from "../components/OurProcess";
import BeforeAfter from "../components/BeforeAfter";
import QuotationPreview from "../components/QuotationPreview";
import InternationalPresence from "@/components/InternationalPresence";
import HeritageVault from "../components/HeritageVault";
import DoveGallery from "../components/DoveGallery";
import Workshops from "../components/Workshops";

export default function Home() {
  return (
    <main>
      <Navbar/>
      <Hero />  
      <Stats />
      <Services />
      <Artwork />
      <SignatureProjects />
      <RoyalRecognition />
      <HeritageVault />
      <DoveGallery />
      <AIStudio />
      <BeforeAfter />
      <OurProcess />
      <Gallery />
      <QuotationPreview /> 
      <GlobalVision />
      <InternationalPresence/> 
      <CommunityImpact />
      <Workshops />
      <Testimonials />
      <Contact />
      <Footer />
      



    </main>
  );
}