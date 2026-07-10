import { Hero } from "@/components/features/Hero";
import { About } from "@/components/features/About";
import { Journey } from "@/components/features/Journey";
import { VideoSection } from "@/components/features/VideoSection";
import { Testimonials } from "@/components/features/Testimonials";
import { Faq } from "@/components/features/Faq";
import MediaGallery from "@/components/carousel/MediaGallery";
import { MenuCatalog } from "@/components/features/MenuCatalog";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Journey />
      <VideoSection />
      <MediaGallery />
      <MenuCatalog />
      <Testimonials />
      <Faq />
      
      {/* Monte seu Evento (Fase 5) - Wizard será chamado pelo Navbar/Hero */}
    </>
  );
}
