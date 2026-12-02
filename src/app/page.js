import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Journey from "@/components/sections/Journey";
import Strengths from "@/components/sections/Strengths";
import Experience from "@/components/sections/Experience";
import Community from "@/components/sections/Community";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Marquee />
      <Journey />
      <Strengths />
      <Experience />
      <Community />
      <Skills />
      <Contact />
    </main>
  );
}
