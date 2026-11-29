import React from 'react';

// Splits a headline into words that rise out of a clipped line, staggered.
// load: plays once on page load; otherwise driven by scroll (CSS view timeline).
export const Words: React.FC<{ text: string; load?: boolean }> = ({ text, load }) => (
  <>
    {text.split(' ').map((w, i) => (
      <React.Fragment key={i}>
        {i > 0 && ' '}
        {/* Clip vertically only, with room below so descenders (y, g, p) aren't cut */}
        <span className="-mb-[0.3em] inline-block overflow-x-visible overflow-y-clip pb-[0.3em] align-bottom">
          <span className={load ? 'word-load' : 'word'} style={{ '--i': i } as React.CSSProperties}>
            {w}
          </span>
        </span>
      </React.Fragment>
    ))}
  </>
);
