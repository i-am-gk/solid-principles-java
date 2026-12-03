import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OverviewSection from './components/OverviewSection';
import PrincipleSection from './components/PrincipleSection';
import ComparisonSection from './components/ComparisonSection';
import Footer from './components/Footer';
import { PRINCIPLES } from './data/principles';

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('solid-theme');
    if (saved === 'dark') {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('solid-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('solid-theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
      <main className="flex-1">
        <HeroSection />
        <OverviewSection />
        <div>
          {PRINCIPLES.map((principle, index) => (
            <PrincipleSection
              key={principle.id}
              principle={principle}
              index={index}
            />
          ))}
        </div>
        <ComparisonSection />
      </main>
      <Footer />
    </div>
  );
}
