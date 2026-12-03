import { motion } from 'framer-motion';
import { BookOpen, Lightbulb, Sparkles, CheckCircle2 } from 'lucide-react';
import JavaCodeBlock from './JavaCodeBlock';
import PrincipleVisualizer from './PrincipleVisualizer';

export default function PrincipleSection({ principle, index }) {
  const isReversed = index % 2 === 1;

  return (
    <section
      id={principle.id}
      className={`py-14 sm:py-20 border-t border-slate-200/75 dark:border-slate-800/75 ${
        index % 2 === 1
          ? 'bg-slate-100/50 dark:bg-slate-900/35'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* Conceptual Teaching Column */}
          <div
            className={`lg:col-span-5 space-y-5 ${
              isReversed ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            {/* Header & Full Name */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl font-display text-2xl font-bold text-white bg-gradient-to-br ${principle.accent.gradient} shadow-md`}
                >
                  {principle.letter}
                </span>
                <div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${principle.accent.badgeBg} ${principle.accent.badgeText}`}
                  >
                    Principle {principle.number} of 05
                  </span>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                    {principle.tagline}
                  </div>
                </div>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {principle.name}
              </h2>
            </div>

            {/* 1. Simple Definition */}
            <div
              className={`rounded-2xl border border-slate-200 dark:border-slate-800 border-l-4 ${principle.accent.leftAccent} bg-white dark:bg-slate-900/90 p-4 shadow-xs`}
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                <BookOpen className="w-3.5 h-3.5" style={{ color: principle.accent.hex }} />
                <span>Definition</span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                {principle.definition}
              </p>
            </div>

            {/* 2. Beginner-Friendly Explanation */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Simple Explanation
              </div>
              <p className="text-base font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                {principle.explanation}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {principle.teachingNote}
              </p>
            </div>

            {/* 3. Practical Real-World Example */}
            <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Lightbulb className="w-4 h-4" style={{ color: principle.accent.hex }} />
                <span>Real-World Example: {principle.realWorldExample.title}</span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {principle.realWorldExample.scenario}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {principle.realWorldExample.lesson}
              </p>
            </div>

            {/* 4. Takeaway */}
            <div
              className={`rounded-2xl border ${principle.accent.border} ${principle.accent.softCard} p-4 flex items-start gap-3`}
            >
              <CheckCircle2
                className="w-5 h-5 shrink-0 mt-0.5"
                style={{ color: principle.accent.hex }}
              />
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-0.5">
                  <Sparkles className="w-3 h-3" style={{ color: principle.accent.hex }} />
                  <span>Key Takeaway</span>
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                  {principle.takeaway}
                </p>
              </div>
            </div>
          </div>

          {/* Code & Interactive Visualizer Column */}
          <div
            className={`lg:col-span-7 space-y-4 ${
              isReversed ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <JavaCodeBlock
              fileName={principle.fileName}
              code={principle.javaCode}
              consoleLines={principle.consoleLines}
              accentHex={principle.accent.hex}
              letter={principle.letter}
            />
            <PrincipleVisualizer id={principle.id} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
