import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PanchayatHighlights from "@/components/PanchayatHighlights";
import ServicesGrid from "@/components/ServicesGrid";
import PanchayatMembers from "@/components/PanchayatMembers";
import AnnouncementsSection from "@/components/AnnouncementsSection";
import GallerySection from "@/components/GallerySection";
import FeedbackSection from "@/components/FeedbackSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <PanchayatHighlights />
        <ServicesGrid />
        <PanchayatMembers />
        <AnnouncementsSection />
        <GallerySection />
        <FeedbackSection />
      </main>
      <Footer />
    </div>
  );
}
