"use client";

import b from '../blog.module.css';

export default function ScrollToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={b.toTop}
      aria-label="Scroll to top"
    >
      <svg width="20" height="26" viewBox="0 0 20 26" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M10 25V2M4 8l6-6 6 6" />
      </svg>
    </button>
  );
}
