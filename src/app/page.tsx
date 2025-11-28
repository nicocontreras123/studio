import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Hero } from '@/components/sections/hero';
import { Services } from '@/components/sections/services';
import { Plans } from '@/components/sections/plans';
import { Contact } from '@/components/sections/contact';
import { Projects } from '@/components/sections/projects';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Projects />
        <Plans />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
