import { useState } from 'react';
import { Check, Copy, Play, Terminal, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const JAVA_KEYWORDS = new Set([
  'class',
  'interface',
  'implements',
  'extends',
  'public',
  'private',
  'protected',
  'static',
  'void',
  'new',
  'this',
  'return',
  'import',
  'package',
  'final',
  'abstract',
]);

const JAVA_TYPES = new Set(['String', 'int', 'boolean', 'double', 'float', 'long', 'char']);

function tokenizeJavaLine(line) {
  const tokens = [];
  let i = 0;

  while (i < line.length) {
    // Line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    // String literal
    if (line[i] === '"') {
      let j = i + 1;
      while (j < line.length && line[j] !== '"') {
        if (line[j] === '\\' && j + 1 < line.length) j += 2;
        else j++;
      }
      if (j < line.length) j++;
      tokens.push({ type: 'string', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers and keywords
    if (/[A-Za-z_$]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_$]/.test(line[j])) j++;
      const word = line.slice(i, j);
      const nextChar = line[j];

      if (JAVA_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', value: word });
      } else if (JAVA_TYPES.has(word)) {
        tokens.push({ type: 'type', value: word });
      } else if (/^[A-Z]/.test(word)) {
        tokens.push({ type: 'class', value: word });
      } else if (nextChar === '(') {
        tokens.push({ type: 'method', value: word });
      } else {
        tokens.push({ type: 'ident', value: word });
      }
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[0-9.]/.test(line[j])) j++;
      tokens.push({ type: 'number', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Punctuation or whitespace
    if (/[{}()[\].,;=]/.test(line[i])) {
      tokens.push({ type: 'punct', value: line[i] });
    } else {
      tokens.push({ type: 'plain', value: line[i] });
    }
    i++;
  }

  return tokens;
}

const TOKEN_CLASSES = {
  keyword: 'text-purple-400 font-medium',
  type: 'text-cyan-300',
  class: 'text-amber-300 font-medium',
  method: 'text-sky-300',
  string: 'text-emerald-300',
  comment: 'text-slate-500 italic',
  number: 'text-orange-300',
  punct: 'text-slate-400',
  ident: 'text-slate-100',
  plain: 'text-slate-100',
};

export default function JavaCodeBlock({ fileName, code, consoleLines, accentHex, letter }) {
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800/80 bg-[#0d1117] shadow-2xl shadow-slate-950/30">
      {/* IDE Window Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-slate-800/90 gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="inline-flex items-center justify-center w-5 h-5 rounded text-[11px] font-bold text-white shrink-0"
              style={{ backgroundColor: accentHex }}
            >
              {letter}
            </span>
            <span className="font-mono text-xs sm:text-sm text-slate-300 truncate">
              {fileName}
            </span>
            <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-slate-800 text-slate-400 border border-slate-700/80">
              Java
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {consoleLines && consoleLines.length > 0 && (
            <button
              type="button"
              onClick={() => setShowOutput((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
              aria-expanded={showOutput}
            >
              {showOutput ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                  <span>Hide Output</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" style={{ color: accentHex }} />
                  <span>Run Preview</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/80"
            aria-label={`Copy ${fileName} Java code`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden xs:inline">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Lines */}
      <div className="code-scroll overflow-x-auto py-4 px-2 sm:px-4 font-mono text-[13px] sm:text-sm leading-relaxed">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, lineIdx) => {
              const tokens = tokenizeJavaLine(line);
              return (
                <tr
                  key={lineIdx}
                  className="hover:bg-slate-800/35 transition-colors duration-150"
                >
                  <td className="select-none pr-4 pl-2 text-right text-xs text-slate-600 w-9 align-top">
                    {lineIdx + 1}
                  </td>
                  <td className="whitespace-pre pr-4">
                    {tokens.length === 0 ? (
                      <span>&nbsp;</span>
                    ) : (
                      tokens.map((token, tIdx) => (
                        <span key={tIdx} className={TOKEN_CLASSES[token.type]}>
                          {token.value}
                        </span>
                      ))
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Interactive Simulated Console Output */}
      <AnimatePresence initial={false}>
        {showOutput && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-t border-slate-800 bg-[#090d14]"
          >
            <div className="px-4 py-3 font-mono text-xs sm:text-[13px]">
              <div className="flex items-center gap-2 text-slate-400 mb-2">
                <Terminal className="w-3.5 h-3.5" style={{ color: accentHex }} />
                <span className="uppercase tracking-wider text-[11px] font-semibold">
                  Sample Execution Output
                </span>
              </div>
              <div className="space-y-1.5">
                {consoleLines.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 rounded-lg bg-slate-900/80 border border-slate-800/80 px-3 py-2"
                  >
                    <span className="text-slate-400 shrink-0">$ {item.label}</span>
                    <span className="hidden sm:inline text-slate-600">→</span>
                    <span className="text-emerald-300 font-medium">{item.output}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
