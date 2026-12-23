import { useEffect, useState } from 'react';
import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import { PageLoader } from './components/PageLoader';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { WorkProcess } from './components/WorkProcess';

function isUnknownPath(pathname: string): boolean {
  return pathname !== '/' && pathname !== '/index.html';
}

export function App() {
  const [showNotFound, setShowNotFound] = useState<boolean>(() =>
    isUnknownPath(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setShowNotFound(isUnknownPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleBackHome = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setShowNotFound(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showNotFound) {
    return (
      <>
        <PageLoader />
        <Navbar onNavigateHome={handleBackHome} />
        <NotFound onBackHome={handleBackHome} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#06050a] text-slate-100 overflow-x-clip">
      <PageLoader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <WorkProcess />
        <Contact />
      </main>
      <Footer onShowNotFoundPreview={() => setShowNotFound(true)} />
      <BackToTop />
    </div>
  );
}

export default App;
