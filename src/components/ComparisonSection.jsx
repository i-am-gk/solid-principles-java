import { motion } from 'framer-motion';
import { ArrowUp, GraduationCap } from 'lucide-react';
import { PRINCIPLES } from '../data/principles';

export default function ComparisonSection() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="summary"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/80 bg-grid-pattern"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-10"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
            Quick Reference
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            SOLID at a Glance
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Click any row to revisit its Java example and real-world analogy.
          </p>
        </motion.div>

        {/* Compact Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 shadow-lg shadow-slate-900/5"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/60">
                <th className="py-3.5 px-4 sm:px-6 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 w-36 sm:w-64">
                  Principle
                </th>
                <th className="py-3.5 px-4 sm:px-6 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Main Idea
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {PRINCIPLES.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors group"
                >
                  <td className="py-4 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-display font-bold text-sm text-white bg-gradient-to-br ${item.accent.gradient} shrink-0 group-hover:scale-105 transition-transform`}
                      >
                        {item.letter}
                      </span>
                      <span className="hidden sm:inline font-semibold text-sm text-slate-800 dark:text-slate-200">
                        {item.shortName}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-sm sm:text-base font-medium text-slate-700 dark:text-slate-200">
                    {item.comparisonIdea}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Final Animated Banner Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-12 rounded-3xl p-8 sm:p-10 text-center bg-slate-900 dark:bg-slate-900 border border-slate-800 shadow-2xl relative overflow-hidden"
        >
          {/* Accent Glow Line */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-1"
            style={{
              background: 'linear-gradient(90deg, #10B981, #3B82F6, #F59E0B, #8B5CF6, #F43F5E)',
            }}
          />

          <div className="flex items-center justify-center gap-2 mb-4">
            {PRINCIPLES.map((p, idx) => (
              <motion.span
                key={p.letter}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: idx * 0.18,
                  ease: 'easeInOut',
                }}
                className="w-7 h-7 rounded-lg font-display font-bold text-xs text-white inline-flex items-center justify-center"
                style={{ backgroundColor: p.accent.hex }}
              >
                {p.letter}
              </motion.span>
            ))}
          </div>

          <p className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Good Software Design Starts with SOLID Principles.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('hero')}
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-all shadow-sm"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Back to Top</span>
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 px-3 py-2">
              <GraduationCap className="w-4 h-4 text-slate-300" />
              <span>Java Object-Oriented Design Reference</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
