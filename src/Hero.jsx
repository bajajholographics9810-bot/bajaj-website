import React, { useEffect, useState, useRef } from "react";
const slides = [
  [
    "ai",
    "AI & automation",
    "AI built for",
    "your business.",
    "Turn contracts into searchable data, automate support and connect AI to the tools your team already uses.",
    "Explore AI",
    "#service3",
  ],
  [
    "",
    "Software engineering",
    "Software built",
    "for growth.",
    "Bajaj Infocom builds custom software, AI solutions and cloud platforms that grow with your business.",
    "Explore services",
    "#services",
  ],
  [
    "apps12",
    "Web & mobile development",
    "One product.",
    "Every screen.",
    "We build websites and mobile apps that let customers start on one device and pick up where they left off on another.",
    "Explore apps",
    "#service2",
  ],
];
export const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export function Hero() {
  const [index, setIndex] = useState(0),
    [paused, pause] = useState(reduced),
    video = useRef(null),
    hero = useRef(null),
    touch = useRef(null);
  const [style, topic, title, accent, copy, cta, href] = slides[index];
  const move = (n) => setIndex((i) => (i + n + slides.length) % slides.length);
  useEffect(() => {
    const v = video.current;
    if (paused) {
      v?.pause();
      return;
    }
    v?.play().catch(() => {});
    const id = setInterval(() => {
      if (
        !document.hidden &&
        hero.current.getBoundingClientRect().bottom > 100 &&
        !hero.current.querySelector(".actions:focus-within")
      )
        move(1);
    }, 8500);
    return () => clearInterval(id);
  }, [paused, index]);
  function swipe(e) {
    const p = e.changedTouches[0],
      s = touch.current;
    if (!s) return;
    const dx = p.clientX - s.clientX;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(p.clientY - s.clientY))
      move(dx < 0 ? 1 : -1);
  }
  return (
    <section
      className={"hero " + style}
      ref={hero}
      onTouchStart={(e) => (touch.current = e.touches[0])}
      onTouchEnd={swipe}
    >
      {index === 0 ? (
        <div className="demo" aria-hidden="true">
          <video
            ref={video}
            muted
            loop
            playsInline
            id="aura"
            src="./banners/ai.mp4"
            poster="./banners/ai.png"
          />
        </div>
      ) : (
        <img
          alt=""
          className={index === 1 ? "softwareArt" : "appsArt"}
          src={index === 1 ? "./banners/software.png" : "./banners/apps.png"}
        />
      )}
      <div className="wrap">
        <div className="tag" id="topic">
          {topic}
        </div>
        <div aria-live="polite">
          <h1>
            {title}
            <br />
            <em>{accent}</em>
          </h1>
          <p id="intro">{copy}</p>
        </div>
        <div className="actions">
          <a className="btn" href={href}>
            {cta} <span>→</span>
          </a>
          <a href="#work">
            View our work <span>↗</span>
          </a>
        </div>
        <div
          className="controls"
          style={{ "--progress": ((index + 1) * 100) / 3 + "%" }}
        >
          <button aria-label="Previous slide" onClick={() => move(-1)}>
            ←
          </button>
          <button aria-label="Next slide" onClick={() => move(1)}>
            →
          </button>
          <small id="counter">0{index + 1}</small>
          <i />
          <small>03</small>
          <button
            className="play"
            aria-label={paused ? "Play banners" : "Pause banners"}
            onClick={() => pause(!paused)}
          >
            {paused ? "▶" : "Ⅱ"}
          </button>
        </div>
      </div>
    </section>
  );
}
export function Stats() {
  const box = useRef(null),
    [progress, set] = useState(reduced() ? 1 : 0);
  useEffect(() => {
    if (reduced()) return;
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        function tick(t) {
          const x = Math.max(0, Math.min(1, (t - start) / 1900));
          set(1 - (1 - x) ** 2);
          if (x < 1) frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.15 },
    );
    observer.observe(box.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={box} className="stats wrap">
      {[
        [120, "Products shipped"],
        [15, "Countries served"],
        [45, "Engineers & designers"],
        [98, "Client retention"],
      ].map(([n, name]) => (
        <div key={name}>
          <b>
            {Math.round(n * progress)}
            {n === 98 ? "%" : "+"}
          </b>
          {name}
        </div>
      ))}
    </div>
  );
}
