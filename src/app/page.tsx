import Header from '@/components/header';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import Projects from '@/components/sections/projects';
import Skills from '@/components/sections/skills';
import Experience from '@/components/sections/experience';
import About from '@/components/sections/about';
import Achievements from '@/components/sections/achievements';
import Contact from '@/components/sections/contact';
import Footer from '@/components/footer';
import GoToTop from '@/components/go-to-top';
import ParticleBackground from '@/components/particle-background';

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <ParticleBackground />
      <div className="relative z-10 flex min-h-screen flex-col bg-transparent px-[20px]">
        <Header />
        <main className="flex-grow">
          <Hero />
          <Services />
          <Projects />
          <Experience />
          <About />
          <Skills />
          <Achievements />
          <Contact />
        </main>
        <Footer />
        <GoToTop />
      </div>
    </div>
  );
}
