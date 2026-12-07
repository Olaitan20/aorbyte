import { Navbar } from "@/components/Navbar";
import { AbioInAction } from "@/components/sections/AbioInAction";
import { Capabilities } from "@/components/sections/Capabilities";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Infrastructure } from "@/components/sections/Infrastructure";
import { Intro } from "@/components/sections/Intro";
import { Vision } from "@/components/sections/Vision";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Intro />
        <Capabilities />
        <Infrastructure />
        <Ecosystem />
        <AbioInAction />
        <Industries />
        <Vision />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
