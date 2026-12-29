import Preloader from "@/components/Preloader";
import HeroSection from "@/components/homepage/HeroSection";
import AreasofExpertise from "@/components/homepage/AreasofExpertise";
import TeknovaceDifference from "@/components/homepage/TeknovaceDifference";
import OurTrustedPartners from "@/components/homepage/OurTrustedPartners";
import FAQHome from "@/components/homepage/FAQHome";

export default function Home() {
  return (
    <>
      <Preloader />
      <HeroSection />
      <AreasofExpertise />
      <TeknovaceDifference />
      <OurTrustedPartners />
      <FAQHome />
    </>
  );
}
