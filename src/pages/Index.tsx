import HeroSection from "@/components/sections/HeroSection";
import PositioningStatement from "@/components/sections/PositioningStatement";
import ProfileIntro from "@/components/sections/ProfileIntro";
import ClientImages from "@/components/sections/ClientImages";
import DiscoverStory from "@/components/sections/DiscoverStory";
import ContactSection from "@/components/sections/ContactSection";
import ChocolateFooter from "@/components/sections/ChocolateFooter";
import ContactWidget from "@/components/widgets/ContactWidget";

const Index = () => (
  <main className="min-h-screen bg-background">
    <HeroSection />
    <PositioningStatement />
    <ProfileIntro />
    <DiscoverStory />
    <ClientImages />
    <ContactSection />
    <ChocolateFooter />
    <ContactWidget />
  </main>
);

export default Index;
