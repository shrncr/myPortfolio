"use client";

import { useCallback, useState } from "react";
import { Chrome, Footer, Preloader } from "./Chrome";
import { About, Blog, Contact, Education, Experience, Hero, Honors, Marquee, Projects, Speaking } from "./Sections";
import s from "./home.module.css";

export default function HomePage({ posts }) {
  const [ready, setReady] = useState(false);
  const [view, setView] = useState("all");
  const onReady = useCallback(() => setReady(true), []);

  // The hero circles also jump to About so the change is visible.
  const chooseView = (id, jump) => {
    setView(id);
    if (jump) document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={s.page}>
      <Preloader onDone={onReady} />
      <Chrome />
      <div className={s.main}>
        <Hero ready={ready} view={view} onView={chooseView} />
        <Marquee />
        <About view={view} />
        <Projects />
        <Education />
        <Experience view={view} onView={chooseView} />
        <Speaking />
        <Honors />
        <Blog posts={posts} />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
