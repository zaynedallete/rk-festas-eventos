import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Buffet from "@/components/Buffet";
import Gallery from "@/components/Gallery";
import ForWho from "@/components/ForWho";
import Differentials from "@/components/Differentials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Buffet />
        <Gallery />
        <ForWho />
        <Differentials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
