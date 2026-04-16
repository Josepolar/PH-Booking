import Hero from "@/components/sections/Hero";
import CoordinateNav from "@/components/sections/CoordinateNav";
import DestinationsGrid from "@/components/sections/DestinationsGrid";
import PullQuote from "@/components/sections/PullQuote";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <CoordinateNav />
      <DestinationsGrid />
      <PullQuote />
      <Footer />
    </>
  );
}
