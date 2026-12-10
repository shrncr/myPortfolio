"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import NextLink from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { education, experiences, honors, intro, links, projectCategories, projects, stack, talks, views } from "./data";
import s from "./home.module.css";

const ease = [0.22, 1, 0.36, 1];

/* Line-drawn tulip. Stands in for the photo cut-out in the hero. */
const STEM = "M150 600 C 147 500, 156 380, 150 244";
const LEAVES = [
  "M151 532 C 208 484, 242 402, 250 330 C 200 381, 165 463, 152 500",
  "M149 572 C 91 536, 52 465, 40 400 C 92 440, 131 510, 148 540",
];
const BLOOM =
  "M150 246 C 110 244, 92 206, 95 160 C 97 130, 104 106, 113 84 C 121 102, 127 116, 133 128 C 138 106, 143 86, 150 62 C 157 86, 162 106, 167 128 C 173 116, 179 102, 187 84 C 196 106, 203 130, 205 160 C 208 206, 190 244, 150 246 Z";
const PETAL_LINES = ["M133 128 C 128 172, 134 216, 150 246", "M167 128 C 172 172, 166 216, 150 246"];

function Tulip({ ready, className, small = false }) {
  const reduce = useReducedMotion();
  const draw = (delay) =>
    reduce
      ? { initial: false, animate: { pathLength: 1 } }
      : {
          initial: { pathLength: 0 },
          animate: { pathLength: ready ? 1 : 0 },
          transition: { duration: 1.6, delay, ease },
        };
  return (
    <svg
      className={className}
      viewBox={small ? "60 40 180 260" : "0 40 300 560"}
      fill="none"
      stroke="currentColor"
      strokeWidth={small ? 4 : 1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <motion.path
        d={BLOOM}
        stroke="none"
        fill="var(--petal)"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: ready || reduce ? 1 : 0 }}
        transition={{ duration: 1.2, delay: reduce ? 0 : 1.2 }}
      />
      <motion.path d={STEM} {...draw(0)} />
      {LEAVES.map((d, i) => (
        <motion.path key={d} d={d} {...draw(0.3 + i * 0.2)} />
      ))}
      <motion.path d={BLOOM} {...draw(0.6)} />
      {PETAL_LINES.map((d) => (
        <motion.path key={d} d={d} {...draw(1)} />
      ))}
    </svg>
  );
}

export function Hero({ ready, view, onView }) {
  const rise = (delay) => ({
    initial: { opacity: 0, y: 28 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section className={s.hero} id="top">
      <Tulip ready={ready} className={s.tulip} />

      <div className={s.chooser}>
        <motion.p
          id="view-label"
          className={s.chooserLabel}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          What brings you here?
        </motion.p>
      <div className={s.circles} role="group" aria-labelledby="view-label">
        {views.map((v, i) => (
          <motion.button
            key={v.id}
            type="button"
            className={s.circle}
            aria-pressed={view === v.id}
            onClick={() => onView(v.id, true)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.5 + i * 0.12, ease }}
          >
            {v.label}
          </motion.button>
        ))}
      </div>
      </div>

      <div className={s.heroText}>
        <motion.h1 className={s.heroName} {...rise(0.2)}>
          <b>Sara</b> Hrnciar
        </motion.h1>
        <motion.p className={s.heroLine} {...rise(0.35)}>
          Software engineer, <em>researcher</em>, and speaker. Solutions Architect II for IBM watsonx at TD SYNNEX.
        </motion.p>
        <motion.div {...rise(0.5)}>
          <a className={s.pill} href="#about">Find out more</a>
        </motion.div>
      </div>

      <svg className={s.scrollCue} viewBox="0 0 34 56" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="17" cy="17" r="15" />
        <path d="M17 8v46M12 49l5 5 5-5" />
      </svg>
    </section>
  );
}

export function Marquee() {
  const items = [...stack, ...stack];
  return (
    <div className={s.marquee}>
      <p className={s.srOnly}>Tools I work with: {stack.join(", ")}</p>
      <div className={s.marqueeTrack} aria-hidden="true">
        {items.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}

const RING_TEXT = "software engineer · researcher · speaker · teacher · writer · ";
const RING_R = 212;

export function About({ view }) {
  const body = intro[view] ?? intro.all;
  return (
    <section className={s.about} id="about">
      <div className={s.aboutText}>
        <h2 className={s.title}>
          About <em>me</em>
        </h2>
        <p className={s.lead}>
          I graduated <em>magna cum laude</em> from The University of Tampa with a B.S. in Computer Science and a
          minor in mathematics. In Spring 2027, I&rsquo;m starting my M.S. in Computer Science at Georgia Tech
          through OMSCS, specializing in artificial intelligence.
        </p>
        <motion.p key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          {body}
        </motion.p>
        <div className={s.pills}>
          <a className={s.pill} href={links.linkedin} target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn
          </a>
        </div>
      </div>

      <div className={s.aboutRing}>
        <div className={s.ring}>
          <svg className={s.ringText} viewBox="0 0 500 500" aria-hidden="true">
            <defs>
              <path
                id="ring-path"
                d={`M250,250 m-${RING_R},0 a${RING_R},${RING_R} 0 1,1 ${RING_R * 2},0 a${RING_R},${RING_R} 0 1,1 -${RING_R * 2},0`}
              />
            </defs>
            <text fontSize="40" fill="currentColor">
              <textPath href="#ring-path" textLength={Math.floor(2 * Math.PI * RING_R)} lengthAdjust="spacing">
                {RING_TEXT + RING_TEXT}
              </textPath>
            </text>
          </svg>
          <div className={s.ringPhoto}>
            <Image src="/IMG_0545.JPG" alt="Presenting my research at The University of Tampa" fill sizes="300px" />
          </div>
        </div>
      </div>
    </section>
  );
}

// Phones start with fewer cards, since the grid is one column there.
const NARROW = "(max-width: 640px)";
const subscribeNarrow = (cb) => {
  const mq = window.matchMedia(NARROW);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useNarrow = () =>
  useSyncExternalStore(subscribeNarrow, () => window.matchMedia(NARROW).matches, () => false);

export function Projects() {
  const [cat, setCat] = useState("Featured");
  const [showAll, setShowAll] = useState(false);
  const preview = useNarrow() ? 3 : 6;
  const list = cat === "All" ? projects : projects.filter((p) => p.category.includes(cat));
  const shown = showAll ? list : list.slice(0, preview);

  const pick = (c) => {
    setCat(c);
    setShowAll(false);
  };

  return (
    <section className={s.projects} id="projects">
      <div className={s.projectsHead}>
        <h2 className={s.title}>
          Selected <em>projects</em>
        </h2>
        <div className={s.pills} role="group" aria-label="Filter projects">
          {projectCategories.map((c) => (
            <button key={c} type="button" className={s.pill} aria-pressed={cat === c} onClick={() => pick(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <motion.ul
        key={cat}
        className={s.projectGrid}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {shown.map((p, i) => (
          <li key={p.title} className={s.project}>
            <div className={s.projectTop}>
              <span className={s.projectNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className={s.projectLinks}>
                <a href={p.source} target="_blank" rel="noopener noreferrer"
                  aria-label={`${p.title} source code`}>Source</a>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer"
                    aria-label={`${p.title} live site`}>Live site</a>
                )}
              </span>
            </div>
            <h3 className={s.projectTitle}>{p.title}</h3>
            <p className={s.projectDesc}>{p.desc}</p>
            <p className={s.projectSkills}>{p.skills.join(" / ")}</p>
          </li>
        ))}
      </motion.ul>

      <div className={s.projectsFoot}>
        {list.length > preview && (
          <button type="button" className={s.pill} onClick={() => setShowAll((a) => !a)}>
            {showAll ? "Show fewer" : `Show all ${list.length}`}
          </button>
        )}
        <a className={s.pill} href={links.github} target="_blank" rel="noopener noreferrer">More on GitHub</a>
      </div>
    </section>
  );
}

function ExpItem({ e }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className={s.expRow}>
      <h3 className={s.expHead}>
        <button type="button" className={s.expToggle} aria-expanded={open} aria-controls={id}
          onClick={() => setOpen((o) => !o)}>
          <span className={s.expDate}>{e.date}</span>
          <span className={s.expMain}>
            <span className={s.expTitle}>{e.title}</span>
            <span className={s.expCompany}>{e.company}</span>
          </span>
          <span className={s.plus} aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className={s.expBody}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
          >
            <p>{e.description}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

const EXP_PREVIEW = 5;
// Experience has no "Everything" filter: the hero's "all" view shows Professional here.
const EXP_VIEWS = views.filter((v) => v.id !== "all");

export function Education() {
  return (
    <section className={s.experience} id="education">
      <div className={s.experienceHead}>
        <h2 className={s.title}>
          <em>Education</em>
        </h2>
      </div>
      <ul className={s.expList}>
        {education.map((e) => (
          <li key={e.degree} className={s.expRow}>
            <div className={s.eduRow}>
              <span className={s.expDate}>{e.date}</span>
              <div className={s.expMain}>
                <h3 className={s.expTitle}>{e.degree}</h3>
                <span className={s.expCompany}>{e.school}</span>
                <span className={s.eduDetails}>{e.details}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Experience({ view, onView }) {
  const [showAll, setShowAll] = useState(false);
  const filter = view === "all" ? "professional" : view;
  const list = experiences.filter((e) => e[filter]);
  const shown = showAll ? list : list.slice(0, EXP_PREVIEW);
  return (
    <section className={s.experience} id="experience">
      <div className={s.experienceHead}>
        <h2 className={s.title}>
          <em>Experience</em>
        </h2>
        <div className={s.pills} role="group" aria-label="Filter experience">
          {EXP_VIEWS.map((v) => (
            <button key={v.id} type="button" className={s.pill} aria-pressed={filter === v.id}
              onClick={() => onView(v.id, false)}>
              {v.label}
            </button>
          ))}
        </div>
      </div>
      <motion.ul key={filter} className={s.expList} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}>
        {shown.map((e) => (
          <ExpItem key={e.title + e.company} e={e} />
        ))}
      </motion.ul>
      {list.length > EXP_PREVIEW && (
        <div className={s.expFoot}>
          <button type="button" className={s.pill} onClick={() => setShowAll((a) => !a)}>
            {showAll ? "Show fewer" : `Show all ${list.length}`}
          </button>
        </div>
      )}
    </section>
  );
}

export function Speaking() {
  return (
    <section className={s.speaking} id="speaking">
      <div className={s.speakingHead}>
        <h2 className={s.title}>
          <em>Speaking</em>
        </h2>
        <p>Talks, panels, live demos, and research posters.</p>
      </div>
      <ol className={s.talkGrid}>
        {talks.map((t) => (
          <li key={t.title + t.venue} className={s.talk}>
            <span className={s.talkRole}>{t.role}</span>
            <h3 className={s.talkTitle}>{t.title}</h3>
            <p className={s.talkDesc}>{t.description}</p>
            <p className={s.talkWhere}>
              {t.venue}
              <span className={s.kicker}>{t.date}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Honors() {
  const wrap = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start end", "start 25%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.5, 1.9]);

  return (
    <div className={s.honorsWrap} ref={wrap}>
      <motion.div className={s.dome} style={{ scaleX: reduce ? 1.9 : scaleX }} aria-hidden="true" />
      <section className={s.honors} id="honors">
        <h2 className={s.title}>
          Honors &amp; <em>affiliations</em>
        </h2>
        <ul className={s.honorsGrid}>
          {honors.map((h) => (
            <li key={h.title} className={s.honor}>
              <span className={s.honorYear}>{h.year}</span>
              <h3 className={s.honorTitle}>{h.title}</h3>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function Blog({ posts }) {
  if (!posts?.length) return null;
  return (
    <section className={s.blog} id="blog">
      <div className={s.blogHead}>
        <h2 className={s.title}>
          From the <em>blog</em>
        </h2>
        <p>Technical write-ups, project post-mortems, and things I&apos;m figuring out.</p>
      </div>
      <div className={s.blogGrid}>
        {posts.map((p) => (
          <article key={p.slug} className={s.post}>
            <span className={s.kicker}>
              {p.date} &middot; {p.readTime}
            </span>
            <h3 className={s.postTitle}>
              <NextLink href={`/blog/${p.slug}`}>{p.title}</NextLink>
            </h3>
            <p>{p.excerpt}</p>
            <NextLink className={s.pill} href={`/blog/${p.slug}`} aria-label={`Read ${p.title}`}>
              Read
            </NextLink>
          </article>
        ))}
      </div>
      <div className={s.blogFoot}>
        <NextLink className={s.pill} href="/blog">All posts</NextLink>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className={s.contact} id="contact">
      <Tulip ready small className={s.contactIcon} />
      <h2 className={s.contactTitle}>
        Let&apos;s <em>talk</em>
      </h2>
      <p>
        Whether you&apos;re interested in collaborating on a project or just want to stay in touch, I&apos;d love to
        hear from you.
      </p>
      <div className={s.pills}>
        <a className={s.pill} href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className={s.pill} href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </section>
  );
}
