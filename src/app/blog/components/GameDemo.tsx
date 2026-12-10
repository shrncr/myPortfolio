"use client";

import { useEffect, useState } from 'react';
import h from '../../portfolio/home/home.module.css';
import b from '../blog.module.css';

interface Demo {
  id: string;
  title: string;
  description: string;
  url: string;
  isOriginal: boolean;
}

const demos: Demo[] = [
  {
    id: 'before',
    title: 'Before: Original HTML',
    description: '257 lines, one file with embedded CSS and JS',
    url: 'https://shrncr.github.io/NP-Complete-Escape-Room/',
    isOriginal: true,
  },
  {
    id: 'after',
    title: 'After: React + TypeScript',
    description: '2,100+ lines across 40+ files',
    url: '/escape-room-migrated/index.html',
    isOriginal: false,
  },
];

/** Before/after game demos side by side, each with a fullscreen view. */
export default function GameDemo() {
  const [fullscreen, setFullscreen] = useState<Demo | null>(null);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFullscreen(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [fullscreen]);

  return (
    <section className={b.demo}>
      <div className={b.demoHead}>
        <h2>
          Before <em>and after</em>
        </h2>
        <p>Play both versions: the original single HTML file, and the React app it became.</p>
      </div>

      <div className={b.demoGrid}>
        {demos.map((demo) => (
          <div key={demo.id} className={b.demoCard}>
            <div className={b.demoCardHead}>
              <div>
                <h3>{demo.title}</h3>
                <p>{demo.description}</p>
              </div>
              <span className={b.tag}>{demo.isOriginal ? 'Original' : 'Migrated'}</span>
            </div>
            <div className={b.demoFrame}>
              <iframe src={demo.url} title={demo.title} sandbox="allow-scripts allow-same-origin" />
            </div>
            <div className={b.demoCardFoot}>
              <button type="button" className={h.pill} onClick={() => setFullscreen(demo)}
                aria-label={`View ${demo.title} fullscreen`}>
                Fullscreen
              </button>
            </div>
          </div>
        ))}
      </div>

      {fullscreen && (
        <div className={b.modal} onClick={() => setFullscreen(null)} role="dialog" aria-modal="true"
          aria-labelledby="fullscreen-title">
          <div className={b.modalBox} onClick={(e) => e.stopPropagation()}>
            <div className={b.modalHead}>
              <h3 id="fullscreen-title">{fullscreen.title}</h3>
              <button type="button" className={h.pill} onClick={() => setFullscreen(null)}>
                Close
              </button>
            </div>
            <iframe src={fullscreen.url} title={fullscreen.title} sandbox="allow-scripts allow-same-origin" />
          </div>
        </div>
      )}
    </section>
  );
}
