import { useState } from 'react';
import { DetectorResult } from '@/types';
import { patterns } from '@/data/patterns';

// Simple keyword-based detector (MVP). 
// In future iterations this can call an LLM API for richer NLP matching.
export function useDetector() {
  const [results, setResults] = useState<DetectorResult[]>([]);
  const [loading, setLoading] = useState(false);

  const detect = (userInput: string) => {
    setLoading(true);
    const input = userInput.toLowerCase();

    const scored = patterns.map(pattern => {
      const matches = pattern.keywords.filter(kw => input.includes(kw.toLowerCase()));
      const confidence = Math.min(matches.length / Math.max(pattern.keywords.length, 1), 1);
      return { pattern, confidence, reasoning: buildReasoning(pattern.name, matches) };
    });

    const filtered = scored
      .filter(r => r.confidence > 0)
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 3);

    setTimeout(() => {
      setResults(filtered);
      setLoading(false);
    }, 400); // small delay for UX
  };

  const reset = () => setResults([]);

  return { results, loading, detect, reset };
}

function buildReasoning(patternName: string, matches: string[]): string {
  if (matches.length === 0) return '';
  return `El cas d'ús menciona "${matches.join('", "')}", que són indicadors clau del patró ${patternName}.`;
}
