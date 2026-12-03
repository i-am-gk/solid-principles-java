import { PRINCIPLES } from '../data/principles';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#090d16]/90 backdrop-blur-sm py-8 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="flex items-center gap-1.5 mb-3" aria-hidden="true">
          {PRINCIPLES.map((p) => (
            <span
              key={p.letter}
              className="w-2 h-2 rounded-full opacity-85"
              style={{ backgroundColor: p.accent.hex }}
            />
          ))}
        </div>
        <p className="font-display text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white">
          Made by Ghani Khan
        </p>
        <p className="mt-1 text-xs sm:text-sm italic text-slate-600 dark:text-slate-400">
          For BCS 2A, BCS 2B &amp; BCS 2C
        </p>
      </div>
    </footer>
  );
}
