import {useEffect} from 'react';
import {About} from './components/About';
import {Footer, Header} from './components/Chrome';
import {Clients} from './components/Clients';
import {Contact} from './components/Contact';
import {Hero} from './components/Hero';
import {Process} from './components/Process';
import {Projects} from './components/Projects';
import {Skills} from './components/Skills';
import {useReducedMotion} from './hooks/useReducedMotion';
import {startScroll} from './lib/scroll';

export default function App() {
  const reduced = useReducedMotion();
  useEffect(() => startScroll(reduced), [reduced]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Process />
        <Skills />
        <Clients />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
