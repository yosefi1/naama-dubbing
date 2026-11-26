import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { DemoStage } from "@/components/DemoStage";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <DemoStage />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
