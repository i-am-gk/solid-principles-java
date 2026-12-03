import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, ArrowUpRight } from 'lucide-react';
import { PRINCIPLES } from '../data/principles';

export default function HeroSection() {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const activePrinciple = PRINCIPLES[focusedIndex];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-grid-pattern pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-slate-200/70 dark:border-slate-800/70"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[46rem] h-[22rem] rounded-full opacity-25 dark:opacity-20 blur-3xl transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, ${activePrinciple.accent.hex} 0%, transparent 70%)`,
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Course Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs text-xs font-semibold text-slate-700 dark:text-slate-300 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-blue-500" />
          <span>Interactive Object-Oriented Design Guide · Java Examples</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          SOLID PRINCIPLES
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-5 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed"
        >
          Five Essential Principles for Writing Clean, Maintainable and Scalable Object-Oriented
          Software.
        </motion.p>

        {/* Animated S-O-L-I-D Interactive Visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-10 sm:mt-12"
        >
          <div className="grid grid-cols-5 gap-2 sm:gap-4 max-w-3xl mx-auto">
            {PRINCIPLES.map((item, idx) => {
              const isSelected = idx === focusedIndex;
              return (
                <motion.button
                  key={item.letter}
                  type="button"
                  onMouseEnter={() => setFocusedIndex(idx)}
                  onFocus={() => setFocusedIndex(idx)}
                  onClick={() => {
                    setFocusedIndex(idx);
                    scrollToSection(item.id);
                  }}
                  initial={{ opacity: 0, y: 24, scale: 0.92 }}
                  animate={{
                    opacity: 1,
                    y: [0, idx % 2 === 0 ? -5 : 5, 0],
                    scale: 1,
                  }}
                  transition={{
                    opacity: { duration: 0.45, delay: 0.25 + idx * 0.07 },
                    scale: { duration: 0.45, delay: 0.25 + idx * 0.07 },
                    y: {
                      duration: 4.2 + idx * 0.35,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                      delay: idx * 0.2,
                    },
                  }}
                  whileHover={{ y: -8, scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                  className={`cursor-pointer group relative rounded-2xl p-3 sm:p-5 border transition-all duration-200 text-center bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm ${
                    isSelected
                      ? 'shadow-xl'
                      : 'border-slate-200 dark:border-slate-800 shadow-sm opacity-90 hover:opacity-100'
                  }`}
                  style={{
                    borderColor: isSelected ? item.accent.hex : undefined,
                    boxShadow: isSelected
                      ? `0 0 0 2px ${item.accent.hex}35, 0 16px 35px -12px ${item.accent.hex}45`
                      : undefined,
                  }}
                >
                  <div
                    className={`font-display text-3xl sm:text-5xl font-bold bg-gradient-to-br ${item.accent.gradient} bg-clip-text text-transparent`}
                  >
                    {item.letter}
                  </div>
                  <div className="mt-1.5 text-[10px] sm:text-xs font-semibold text-slate-600 dark:text-slate-300 truncate">
                    {item.shortName.split(' ')[0]}
                  </div>
                  <span
                    className="mt-2 block h-1 w-6 sm:w-10 mx-auto rounded-full transition-all duration-200 group-hover:w-12"
                    style={{ backgroundColor: item.accent.hex }}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Live Focus Caption */}
          <motion.div
            key={activePrinciple.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs text-xs sm:text-sm"
          >
            <span
              className="font-display font-bold px-2 py-0.5 rounded-md text-white text-xs"
              style={{ backgroundColor: activePrinciple.accent.hex }}
            >
              {activePrinciple.letter}
            </span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {activePrinciple.name}
            </span>
            <span className="hidden sm:inline text-slate-400">·</span>
            <span className="text-slate-600 dark:text-slate-300">{activePrinciple.tagline}</span>
            <button
              type="button"
              onClick={() => scrollToSection(activePrinciple.id)}
              className="cursor-pointer inline-flex items-center gap-1 font-semibold hover:underline ml-1"
              style={{ color: activePrinciple.accent.hex }}
            >
              <span>Inspect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={() => scrollToSection('overview')}
            className="cursor-pointer group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-semibold text-sm sm:text-base shadow-lg shadow-slate-900/15 dark:shadow-white/10 transition-all hover:-translate-y-0.5"
          >
            <span>Explore the Principles</span>
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
