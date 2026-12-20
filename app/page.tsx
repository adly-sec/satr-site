import { Contact } from "@/components/sections/Contact";
import { Craft } from "@/components/sections/Craft";
import { Hero } from "@/components/sections/Hero";
import { Principles } from "@/components/sections/Principles";
import { Problem } from "@/components/sections/Problem";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Problem />
      <Process />
      <Work />
      <Projects />
      <Craft />
      <Principles />
      <Contact />
    </main>
  );
}
