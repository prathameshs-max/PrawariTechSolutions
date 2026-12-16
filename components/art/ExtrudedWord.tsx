// A very large word with a stacked-shadow extrusion, set behind a dark section's content.
// Decorative only: hidden from screen readers, and it drifts sideways as the section scrolls past.
export default function ExtrudedWord({ word, className = "" }: { word: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <span data-drift="60" className="extruded block whitespace-nowrap">{word}</span>
    </div>
  );
}
