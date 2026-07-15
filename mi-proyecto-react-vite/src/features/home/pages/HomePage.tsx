import { Loader } from "../components/Loader";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { StorySection } from "../components/StorySection";
import { ProcessSection } from "../components/ProcessSection";
import { GallerySection } from "../components/GallerySection";
import { FeaturedSection } from "../components/FeaturedSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export function HomePage() {
  return (
    <>
      <Loader />
      <Header />
      <Hero />
      <StorySection />
      <ProcessSection />
      <GallerySection />
      <FeaturedSection />
      <ContactSection />
      <Footer />
    </>
  );
}