import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, CheckCircle2, ArrowRight, Layers, ShieldCheck, Cpu } from 'lucide-react';

function SrpVisualizer() {
  const roles = [
    {
      name: 'Student',
      role: 'Data Holder',
      reason: 'Only changes if student attributes (name, marks) change.',
      badge: 'Model',
    },
    {
      name: 'ResultCalculator',
      role: 'Grade Calculation',
      reason: 'Only changes if grading rules change.',
      badge: 'Logic',
    },
    {
      name: 'StudentPrinter',
      role: 'Console Output',
      reason: 'Only changes if display formatting changes.',
      badge: 'Output',
    },
  ];
  const [selected, setSelected] = useState(0);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-emerald-500" />
          Interactive Responsibility Inspector
        </span>
        <span>Click a class</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {roles.map((item, idx) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setSelected(idx)}
            className={`cursor-pointer rounded-xl px-2.5 py-2 text-left border transition-all ${
              selected === idx
                ? 'bg-emerald-500/12 border-emerald-500 text-emerald-800 dark:text-emerald-200 shadow-sm'
                : 'bg-white/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-400/50'
            }`}
          >
            <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {item.badge}
            </div>
            <div className="font-mono text-xs font-semibold truncate mt-0.5">{item.name}</div>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs"
        >
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
            {roles[selected].role}:
          </span>{' '}
          <span className="text-slate-700 dark:text-slate-300">{roles[selected].reason}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function OcpVisualizer() {
  const implementations = [
    { name: 'CashPayment', output: 'Cash payment' },
    { name: 'CardPayment', output: 'Card payment' },
    { name: 'OnlinePayment', output: 'Online payment' },
  ];
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-blue-700 dark:text-blue-300 bg-blue-500/10 border border-blue-500/30 rounded-lg px-2.5 py-1">
          <Lock className="w-3 h-3" />
          interface Payment (Closed to edits)
        </span>
        <span className="text-slate-500 dark:text-slate-400 font-medium">
          Open via <code className="font-mono text-blue-600 dark:text-blue-300">implements</code>
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {implementations.map((impl, idx) => (
          <button
            key={impl.name}
            type="button"
            onClick={() => setActive(idx)}
            className={`cursor-pointer font-mono text-xs px-3 py-1.5 rounded-lg border transition-all ${
              active === idx
                ? 'bg-blue-500 text-white border-blue-500 shadow-sm'
                : 'bg-white/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-400/60'
            }`}
          >
            {impl.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs flex items-center justify-between gap-2">
        <span className="font-mono text-slate-600 dark:text-slate-400">
          payment.pay()
        </span>
        <ArrowRight className="w-3.5 h-3.5 text-blue-500 shrink-0" />
        <span className="font-mono font-semibold text-blue-700 dark:text-blue-300">
          "{implementations[active].output}"
        </span>
      </div>
    </div>
  );
}

function LspVisualizer() {
  const [birdType, setBirdType] = useState('sparrow');

  const isSparrow = birdType === 'sparrow';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
          Substitution Contract Check
        </span>
        <div className="inline-flex rounded-lg bg-slate-200/70 dark:bg-slate-800 p-0.5">
          <button
            type="button"
            onClick={() => setBirdType('sparrow')}
            className={`cursor-pointer px-2.5 py-1 rounded-md font-mono text-xs transition-all ${
              isSparrow
                ? 'bg-amber-500 text-white font-semibold shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Sparrow
          </button>
          <button
            type="button"
            onClick={() => setBirdType('penguin')}
            className={`cursor-pointer px-2.5 py-1 rounded-md font-mono text-xs transition-all ${
              !isSparrow
                ? 'bg-amber-500 text-white font-semibold shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Penguin
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-between">
          <div>
            <div className="font-mono text-slate-500 dark:text-slate-400">Bird.eat()</div>
            <div className="font-medium text-slate-800 dark:text-slate-200">Bird is eating</div>
          </div>
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
        </div>

        <div className="rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-between">
          <div>
            <div className="font-mono text-slate-500 dark:text-slate-400">
              {isSparrow ? 'Flyable.fly()' : 'Penguin.swim()'}
            </div>
            <div className="font-medium text-slate-800 dark:text-slate-200">
              {isSparrow ? 'Sparrow is flying' : 'Penguin is swimming'}
            </div>
          </div>
          <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
        </div>
      </div>
    </div>
  );
}

function IspVisualizer() {
  const [printer, setPrinter] = useState('old');
  const isOld = printer === 'old';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-500 dark:text-slate-400">
          Implemented Interfaces
        </span>
        <div className="inline-flex rounded-lg bg-slate-200/70 dark:bg-slate-800 p-0.5">
          <button
            type="button"
            onClick={() => setPrinter('old')}
            className={`cursor-pointer px-2.5 py-1 rounded-md font-mono text-xs transition-all ${
              isOld
                ? 'bg-violet-500 text-white font-semibold shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            OldPrinter
          </button>
          <button
            type="button"
            onClick={() => setPrinter('modern')}
            className={`cursor-pointer px-2.5 py-1 rounded-md font-mono text-xs transition-all ${
              !isOld
                ? 'bg-violet-500 text-white font-semibold shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            ModernPrinter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl border border-violet-500/40 bg-violet-500/10 px-3 py-2">
          <div className="flex items-center justify-between font-mono font-semibold text-violet-700 dark:text-violet-300">
            <span>Printable</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-violet-500" />
          </div>
          <div className="text-slate-600 dark:text-slate-400 mt-0.5 font-mono">void print()</div>
        </div>

        <div
          className={`rounded-xl border px-3 py-2 transition-all ${
            !isOld
              ? 'border-violet-500/40 bg-violet-500/10'
              : 'border-dashed border-slate-300 dark:border-slate-700 bg-slate-100/60 dark:bg-slate-900/40 opacity-65'
          }`}
        >
          <div className="flex items-center justify-between font-mono font-semibold text-slate-700 dark:text-slate-300">
            <span>Scannable</span>
            <span className="text-[10px] uppercase tracking-wider font-sans">
              {!isOld ? 'Active' : 'Not Needed'}
            </span>
          </div>
          <div className="text-slate-500 dark:text-slate-400 mt-0.5 font-mono">void scan()</div>
        </div>
      </div>
    </div>
  );
}

function DipVisualizer() {
  const [step, setStep] = useState(0);
  const steps = [
    {
      label: '1. Abstraction',
      text: 'Computer stores a reference to InputDevice—not Keyboard.',
    },
    {
      label: '2. Injection',
      text: 'Main creates new Keyboard() and passes it into Computer(keyboard).',
    },
    {
      label: '3. Execution',
      text: 'computer.start() calls device.type() -> "Keyboard typing..."',
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-rose-500" />
          Abstraction Flow
        </span>
        <div className="flex gap-1.5">
          {steps.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setStep(idx)}
              className={`cursor-pointer px-2 py-1 rounded-md text-[11px] font-medium transition-all ${
                step === idx
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'bg-white/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 items-center gap-2 text-center font-mono text-[11px]">
        <div
          className={`rounded-lg px-2 py-2 border transition-all ${
            step === 0 || step === 2
              ? 'border-rose-500 bg-rose-500/12 text-rose-700 dark:text-rose-200 font-semibold'
              : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400'
          }`}
        >
          Computer
        </div>
        <div
          className={`rounded-lg px-2 py-2 border transition-all ${
            step === 0 || step === 1
              ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-200 font-semibold'
              : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400'
          }`}
        >
          InputDevice
          <div className="text-[9px] font-sans uppercase tracking-wider opacity-75">Interface</div>
        </div>
        <div
          className={`rounded-lg px-2 py-2 border transition-all ${
            step === 1 || step === 2
              ? 'border-rose-500 bg-rose-500/12 text-rose-700 dark:text-rose-200 font-semibold'
              : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400'
          }`}
        >
          Keyboard
        </div>
      </div>

      <p className="text-xs text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2">
        {steps[step].text}
      </p>
    </div>
  );
}

export default function PrincipleVisualizer({ id }) {
  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/50 p-4">
      {id === 'srp' && <SrpVisualizer />}
      {id === 'ocp' && <OcpVisualizer />}
      {id === 'lsp' && <LspVisualizer />}
      {id === 'isp' && <IspVisualizer />}
      {id === 'dip' && <DipVisualizer />}
    </div>
  );
}
