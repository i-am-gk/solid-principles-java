import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRINCIPLES } from '../data/principles';

export default function OverviewSection() {
  const scrollToPrinciple = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="overview"
      className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
        className="max-w-3xl mx-auto text-center"
      >
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
          Core Foundation
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          What is SOLID?
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          SOLID is a collection of five object-oriented software design principles that help
          developers write clean, flexible, reusable and maintainable code.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
        {PRINCIPLES.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => scrollToPrinciple(item.id)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            whileHover={{ y: -6 }}
            className={`cursor-pointer group relative text-left rounded-2xl p-5 bg-white dark:bg-slate-900/90 border ${item.accent.border} ${item.accent.hoverBorder} shadow-sm hover:shadow-xl ${item.accent.glow} transition-all duration-200 flex flex-col justify-between overflow-hidden`}
          >
            {/* Top Accent Strip */}
            <div
              className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${item.accent.gradient}`}
            />

            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-xl font-display text-2xl font-bold text-white bg-gradient-to-br ${item.accent.gradient} shadow-sm`}
                >
                  {item.letter}
                </span>
                <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                  {item.number}
                </span>
              </div>

              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white leading-snug">
                {item.letter} — {item.name}
              </h3>

              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.shortDescription}
              </p>
            </div>

            <div
              className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between text-xs font-semibold"
              style={{ color: item.accent.hex }}
            >
              <span>Read &amp; Run Java</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
