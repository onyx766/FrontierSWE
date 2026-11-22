'use client';

import Link from 'next/link';
import type { MouseEvent } from 'react';
import { hudCopy } from '@/data/universe';
import { useUniverse } from '../state/store';
import { BrandMark } from './BrandMark';

const { name: BRAND_NAME, title: BRAND_TITLE } = hudCopy.brand;
const BRAND_LABEL = `${BRAND_NAME} // ${BRAND_TITLE}`;

/** Always on screen: the world is opt-in, so leaving it must never take a search. */
function ExitWorld() {
  return (
    <Link href="/" className="uh-exit" aria-label={hudCopy.exit.long} title={hudCopy.exit.long}>
      <svg viewBox="0 0 16 16" aria-hidden className="uh-exit-arrow">
        <path
          d="M13 8H3.5M7.5 3.5 3 8l4.5 4.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="uh-exit-label">{hudCopy.exit.label}</span>
    </Link>
  );
}

/**
 * The bar is the one piece of the HUD that stays on screen in every view: the
 * world's own mark on the left, and the way back to the portfolio on the right.
 */
export function TopBar() {
  /* The world's own logo means "back to the opening shot"; leaving is the Exit pill. */
  const onBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    useUniverse.getState().overview();
  };

  return (
    <header className="uh-bar">
      <a href="#main" className="uh-brand" aria-label={BRAND_LABEL} onClick={onBrandClick}>
        <BrandMark />
        <span className="uh-brand-text" aria-hidden>
          <span className="uh-brand-name">{BRAND_NAME}</span>
          {' // '}
          {BRAND_TITLE}
        </span>
      </a>

      <div className="uh-bar-right">
        <ExitWorld />
      </div>
    </header>
  );
}
