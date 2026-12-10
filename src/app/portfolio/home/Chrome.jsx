"use client";

import { useEffect, useState } from "react";
import NextLink from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { links } from "./data";
import s from "./home.module.css";

const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "speaking", label: "Speaking" },
  { id: "honors", label: "Honors" },
];

// On the homepage, section links stay in-page; elsewhere they go back to it.
export function Chrome({ onHome = true }) {
  const [open, setOpen] = useState(false);
  const at = (id) => (onHome ? `#${id}` : `/#${id}`);
  const menuItems = [
    ...sections.map((x) => ({ href: at(x.id), label: x.label })),
    { href: "/blog", label: "Blog" },
    { href: at("contact"), label: "Contact" },
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className={s.chrome}>
        <div className={s.topbar}>
          <div className={s.topbarLinks}>
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon fontSize="small" aria-hidden="true" />
              GitHub
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon fontSize="small" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
          <NextLink href={at("contact")}>Contact</NextLink>
        </div>

        <header className={s.header}>
          <button
            type="button"
            className={s.burger}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={s.burgerLines}>
              <i />
              <i />
            </span>
          </button>
          <div className={s.headerInner}>
            <NextLink href={onHome ? "#top" : "/"} className={s.logo}>
              Sara <em>Hern-Car</em>
            </NextLink>
            <nav className={s.nav} aria-label="Main">
              {sections.map((x) => (
                <NextLink key={x.id} href={at(x.id)}>{x.label}</NextLink>
              ))}
              <NextLink href="/blog" aria-current={onHome ? undefined : "page"}>Blog</NextLink>
            </nav>
          </div>
        </header>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className={s.menu}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className={s.menuRail} />
            <ul className={s.menuList}>
              {menuItems.map((item, i) => (
                <li key={item.href}>
                  <NextLink href={item.href} onClick={() => setOpen(false)}>
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    {item.label}
                  </NextLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <aside className={s.rail}>
        {onHome ? (
          <NextLink href="/blog" className={s.railText}>
            Software engineer &amp; researcher &ndash; <em>Read the blog</em>
          </NextLink>
        ) : (
          <NextLink href="/" className={s.railText}>
            Sara Hrnciar &ndash; <em>Back to the portfolio</em>
          </NextLink>
        )}
        <svg width="32" height="48" viewBox="0 0 32 48" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="15" stroke="currentColor" />
          <path d="M16 6v40M11 41l5 5 5-5" stroke="currentColor" />
        </svg>
      </aside>
    </>
  );
}

export function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || sessionStorage.getItem("home-loaded")) {
      setVisible(false);
      onDone();
      return;
    }
    let raf;
    let start;
    const tick = (t) => {
      if (start === undefined) start = t;
      const p = Math.min(1, (t - start) / 1100);
      setCount(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("home-loaded", "1");
        setVisible(false);
        onDone();
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={s.preloader}
          aria-hidden="true"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className={s.preloaderInner}>
            <span className={s.preloaderCount}>{count}%</span>
            <span className={s.preloaderName}>Sara Hrnciar</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Footer() {
  return (
    <footer className={s.footer}>
      <p className={s.footerLine}>Sara Hrnciar &ndash; B.S. Computer Science, The University of Tampa</p>
      <p className={s.footerLinks}>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>|
        <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>|
        <NextLink href="/blog">Blog</NextLink>
      </p>
      <p className={s.footerSmall}>Designed and built by Sara Hrnciar</p>
    </footer>
  );
}
