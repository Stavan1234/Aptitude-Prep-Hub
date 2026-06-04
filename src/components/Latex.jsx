import { useEffect, useRef } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

// Helper to highlight exam traps (moved here to allow integration with text rendering)
function highlightTrapsText(text) {
  if (!text) return '';
  const traps = [
    { word: /\b(normally)\b/gi, class: 'text-amber-400 font-bold border-b border-dashed border-amber-500/40' },
    { word: /\b(leak|leaks)\b/gi, class: 'text-red-400 font-bold animate-pulse' },
    { word: /\b(2 hours more|2 more hours)\b/gi, class: 'text-red-400 font-bold' },
    { word: /\b(upstream)\b/gi, class: 'text-blue-400 font-bold underline' },
    { word: /\b(downstream)\b/gi, class: 'text-cyan-400 font-bold underline' },
    { word: /\b(net profit\/loss|profit\/loss percentage|net profit or loss)\b/gi, class: 'text-yellow-400 font-bold' },
    { word: /\b(difference)\b/gi, class: 'text-amber-400 font-bold' },
    { word: /\b(opposite|opposite to A)\b/gi, class: 'text-orange-400 font-bold' },
    { word: /\b(same direction)\b/gi, class: 'text-orange-400 font-bold' },
    { word: /\b(each|neither|either|Each of)\b/gi, class: 'text-yellow-400 font-bold' },
    { word: /\b(one of the)\b/gi, class: 'text-yellow-400 font-bold' },
    { word: /\b(less|fewer)\b/gi, class: 'text-orange-400 font-bold' },
    { word: /\b(double)\b/gi, class: 'text-yellow-400 font-bold' },
    { word: /\b(second to the left|third to the left|immediate right|immediate left|facing the center)\b/gi, class: 'text-purple-400 font-bold' }
  ];

  let highlighted = text;
  traps.forEach(item => {
    highlighted = highlighted.replace(item.word, (match) => `<span class="${item.class}">${match}</span>`);
  });
  return highlighted;
}

export default function Latex({ formula, displayMode = false }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      try {
        katex.render(formula, containerRef.current, {
          throwOnError: false,
          displayMode: displayMode
        });
      } catch (err) {
        console.error('KaTeX rendering error:', err);
      }
    }
  }, [formula, displayMode]);

  return (
    <span 
      ref={containerRef} 
      className="latex-formula font-mono text-emerald-400 select-all"
    />
  );
}

// Mixed Text & LaTeX rendering component
export function LatexText({ text, highlight = false }) {
  if (!text) return null;

  // Split by $ to find math formulas, but ignore escaped \$
  const parts = text.split(/(?<!\\)\$/);

  return (
    <span>
      {parts.map((part, idx) => {
        const isMath = idx % 2 === 1;
        if (isMath) {
          return <Latex key={idx} formula={part} displayMode={false} />;
        } else {
          // Unescape any escaped dollar signs in the text block
          let processed = part.replace(/\\(\$)/g, '$1');
          processed = processed.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
          if (highlight) {
            processed = highlightTrapsText(processed);
          }
          return (
            <span 
              key={idx} 
              dangerouslySetInnerHTML={{ __html: processed }} 
            />
          );
        }
      })}
    </span>
  );
}

// Multiline formatting helper for Syllabus & Shortcuts
export function LessonTextRenderer({ text, highlight = false }) {
  if (!text) return null;
  const lines = text.split(/\r?\n|\\n/);
  return (
    <div className="space-y-4 mt-2">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
          const content = trimmed.substring(1).trim();
          return (
            <div key={idx} className="flex items-start gap-2.5 pl-4 text-sm leading-relaxed text-gray-350">
              <span className="text-violet-400 mt-1.5 text-xs">•</span>
              <span className="flex-1">
                <LatexText text={content} highlight={highlight} />
              </span>
            </div>
          );
        } else if (trimmed.match(/^\d+\./)) {
          const match = trimmed.match(/^(\d+)\.(.*)/);
          const num = match[1];
          const content = match[2].trim();
          return (
            <div key={idx} className="flex items-start gap-2.5 pl-2 text-sm leading-relaxed text-gray-350">
              <span className="text-violet-400 font-bold font-mono">{num}.</span>
              <span className="flex-1">
                <LatexText text={content} highlight={highlight} />
              </span>
            </div>
          );
        } else if (trimmed === '') {
          return <div key={idx} className="h-3" />;
        }
        return (
          <p key={idx} className="text-sm leading-relaxed text-gray-350">
            <LatexText text={line} highlight={highlight} />
          </p>
        );
      })}
    </div>
  );
}
