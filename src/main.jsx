import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Contact, Footer } from "./Contact";
import { Hero, Stats, reduced } from "./Hero";
import { Services, Projects, Stack, Process } from "./Sections";
import { createGlobe } from "./globe";
import "./style.css";
function Header() {
  const [open, set] = useState(false);
  return (
    <header>
      <div
        className="wrap row"
        onClick={(e) => {
          if (e.target.closest("a")) set(false);
        }}
      >
        <a href="#home" className="logo">
          <img src="icon.png" alt="" />
          <img src="word.png" alt="Bajaj Infocom" />
        </a>
        <nav className={open ? "open" : ""}>
          <a href="#services">Services</a>
          <a href="#work">Our work</a>
          <a href="#technologies">Technologies</a>
          <a href="#process">Process</a>
          <a href="#location">Location</a>
        </nav>
        <a className="btn" href="#contact">
          Get in touch <span>↗</span>
        </a>
        <button
          id="menu"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
const map =
  "https://www.google.com/maps/search/?api=1&query=Spaze+IT+Park+Tower+A+Sector+49+Gurugram";
function Location() {
  const canvas = useRef(null),
    earth = useRef(null),
    pin = useRef(null),
    globe = useRef(null);
  const [spin, set] = useState(!reduced());
  useEffect(() => {
    globe.current = createGlobe(canvas.current, pin.current, earth.current);
  }, []);
  useEffect(() => {
    if (!spin) return;
    let frame, last;
    function tick(t) {
      if (t - last >= 40) {
        globe.current.rotate(Math.min(80, t - last) * 0.009);
        last = t;
      }
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(canvas.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [spin]);
  return (
    <section id="location">
      <div className="wrap split">
        <div className="earth" ref={earth}>
          <canvas
            ref={canvas}
            id="world"
            role="img"
            aria-label="Rotating globe with Gurugram office"
          />
          <a
            className="pin"
            ref={pin}
            href={map}
            onFocus={() => set(false)}
            target="_blank"
            rel="noopener"
          >
            Gurugram ↗
          </a>
        </div>
        <div>
          <div className="tag">Our office</div>
          <h2>Gurugram, India</h2>
          <address>
            Unit 820, Tower A, Spaze IT Park
            <br />
            Sohna Road, Sector 49
            <br />
            Gurugram, Haryana 122018, India
          </address>
          <a href={map} target="_blank" rel="noopener" className="btn">
            Open in Google Maps ↗
          </a>
          <div className="rotate">
            <button id="spin" onClick={() => set(!spin)}>
              {spin ? "Ⅱ Pause globe" : "▷ Rotate globe"}
            </button>
            <button
              id="homePin"
              onClick={() => {
                set(false);
                globe.current.reset();
              }}
            >
              Locate Gurugram
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
function App() {
  const [service, select] = useState(""),
    [visible, show] = useState(false);
  useEffect(() => {
    const footer = document.querySelector("footer");
    function check() {
      show(scrollY > 450 && footer.getBoundingClientRect().top >= innerHeight);
    }
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  function toTop() {
    if (location.hash)
      history.replaceState(null, "", location.pathname + location.search);
    document.getElementById("home").focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced() ? "instant" : "smooth" });
  }
  return (
    <>
      <Header />
      <main id="home" tabIndex={-1}>
        <Hero />
        <Stats />
        <Services select={select} />
        <Projects select={select} />
        <Stack />
        <Process />
        <Location />
        <Contact service={service} setService={select} />
      </main>
      <Footer toTop={toTop} />
      <button
        className="float11"
        hidden={!visible}
        onClick={toTop}
        aria-label="Back to top"
        title="Back to top"
      >
        ↑
      </button>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
