import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, Code2 } from 'lucide-react';
import { PRINCIPLES } from '../data/principles';

export default function Navbar({ isDark, onToggleTheme }) {
  const [activeId, setActiveId] = useState('hero');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const sectionIds = ['hero', 'overview', ...PRINCIPLES.map((p) => p.id), 'summary'];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-[#090d16]/85 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="cursor-pointer flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm group-hover:scale-105 transition-transform">
            <Code2 className="w-5 h-5" />
          </span>
          <div className="text-left">
            <div className="font-display font-bold text-sm sm:text-base tracking-tight text-slate-900 dark:text-white leading-none">
              SOLID Principles
            </div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
              Java OOP Interactive Course
            </div>
          </div>
        </button>

        {/* Quick Navigation */}
        <nav aria-label="Primary sections" className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollTo('overview')}
            className={`hidden md:inline-flex cursor-pointer px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeId === 'overview'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Overview
          </button>

          <div className="flex items-center gap-1 px-1 sm:px-1.5 py-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800">
            {PRINCIPLES.map((p) => {
              const isActive = activeId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => scrollTo(p.id)}
                  title={p.name}
                  className={`cursor-pointer w-6 h-6 sm:w-8 sm:h-7 rounded-lg font-display font-bold text-[11px] sm:text-xs transition-all flex items-center justify-center ${
                    isActive
                      ? 'text-white shadow-sm scale-105'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800'
                  }`}
                  style={isActive ? { backgroundColor: p.accent.hex } : undefined}
                >
                  {p.letter}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollTo('summary')}
            className={`hidden md:inline-flex cursor-pointer px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeId === 'summary'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Summary
          </button>
        </nav>

        {/* Theme Switcher */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-xs"
        >
          {isDark ? (
            <>
              <Sun className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Light</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-indigo-600" />
              <span className="hidden sm:inline">Dark</span>
            </>
          )}
        </button>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        className="h-[2.5px] origin-left"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, #10B981, #3B82F6, #F59E0B, #8B5CF6, #F43F5E)',
        }}
      />
    </header>
  );
}
