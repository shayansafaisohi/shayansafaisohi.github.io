import { Background } from '@/components/Background';
import { Chat } from '@/components/Chat';
import { Effects } from '@/components/Effects';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { LanguageProvider } from '@/components/LanguageProvider';
import { Marquee } from '@/components/Marquee';
import { Process } from '@/components/Process';
import { Projects } from '@/components/Projects';
import { Showcase } from '@/components/Showcase';
import { Skills } from '@/components/Skills';
import { Toast } from '@/components/Toast';

export default function Home() {
  return (
    <LanguageProvider>
      <Background />
      <Header />
      <main id="page-content" className="relative z-10 pt-32 sm:pt-40 pb-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-28 sm:space-y-36">
        <Hero />
        <Marquee />
        <Projects />
        <Skills />
        <Process />
        <Showcase />
        <Footer />
      </main>
      <Chat />
      <Toast />
      <Effects />
    </LanguageProvider>
  );
}
