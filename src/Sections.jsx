import React, { useState, useEffect, useRef } from "react";
import {
  services,
  projects,
  steps,
  serviceCopy,
  phases,
  examples,
  results,
  approaches,
  tech,
} from "./content";
export function Services({ select }) {
  const [active, set] = useState(-1);
  useEffect(() => {
    function navigate(hash) {
      const m = hash.match(/^#service([0-5])$/);
      if (m) {
        set(+m[1]);
        document.getElementById(hash.slice(1)).scrollIntoView();
      }
    }
    function changed() {
      navigate(location.hash);
    }
    function click(e) {
      const link = e.target.closest("a");
      if (link && link.hash === location.hash) navigate(link.hash);
    }
    changed();
    window.addEventListener("hashchange", changed);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("hashchange", changed);
      document.removeEventListener("click", click);
    };
  }, []);
  return (
    <section id="services">
      <div className="wrap">
        <div className="tag">Our services</div>
        <h2>What we build</h2>
        <div className="grid" id="catalog">
          {services.map((s, i) => (
            <details key={s.code} id={"service" + i} open={active === i}>
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  set(active === i ? -1 : i);
                }}
              >
                <div className="visual">
                  <img src={"service-" + i + ".svg"} alt="" />
                </div>
                <h3>{s.title}</h3>
                <p>{serviceCopy[i]}</p>
                <div className="more" />
              </summary>
              <div className="included">
                <ul>
                  {s.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <a href="#contact" onClick={() => select(s.title)}>
                  Discuss this service →
                </a>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
function Filters({ items, value, choose, group }) {
  return (
    <div
      id={group === "projects" ? "filters" : undefined}
      className={group === "technologies" ? "toolFilters" : ""}
      role="group"
      aria-label={"Filter " + group}
    >
      {items.map((item) => (
        <button
          key={item}
          aria-pressed={item === value}
          onClick={() => choose(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
export function Projects({ select }) {
  const [filter, set] = useState("All"),
    [story, open] = useState(null),
    dialog = useRef(null);
  useEffect(() => {
    if (story) dialog.current.showModal();
  }, [story]);
  return (
    <>
      <section id="work">
        <div className="wrap">
          <div className="tag">Selected work</div>
          <div className="workHead">
            <h2>Projects and results</h2>
            <Filters
              items={["All", "AI", "Web", "Mobile", "Cloud"]}
              group="projects"
              value={filter}
              choose={set}
            />
          </div>
          <div className="grid" aria-live="polite">
            {projects
              .filter((x) => filter === "All" || x.category === filter)
              .map((x) => {
                const [value, label] = results[x.id - 1];
                return (
                  <article key={x.id}>
                    <div className="sector">{x.client}</div>
                    <h3>{x.title}</h3>
                    <p>{x.summary}</p>
                    <div className="outcome">
                      <b>{value}</b>
                      {label}
                    </div>
                    <div className="stack">{x.stack.join(" · ")}</div>
                    <button
                      onClick={() => open(x)}
                      aria-label={"View " + x.title}
                    >
                      View project <span>↗</span>
                    </button>
                  </article>
                );
              })}
          </div>
        </div>
      </section>
      <dialog
        ref={dialog}
        id="case"
        onClose={() => open(null)}
        aria-labelledby="storyTitle"
      >
        <button
          id="closeCase"
          aria-label="Close project"
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
        {story && (
          <div id="story">
            <div className="tag">{story.client}</div>
            <h3 id="storyTitle">{story.title}</h3>
            <p>{approaches[story.id - 1]}</p>
            <strong>{story.result}</strong>
            <p>{story.stack.join(" · ")}</p>
            <a
              href="#contact"
              onClick={() => {
                select(services[[3, 1, 2, 4, 3, 1][story.id - 1]].title);
                dialog.current.close();
              }}
            >
              Discuss a similar project →
            </a>
          </div>
        )}
      </dialog>
    </>
  );
}
const groups = [
  "Frontend",
  "Backend",
  "Databases",
  "Cloud",
  "Version control",
  "All",
];
export function Stack() {
  const [filter, set] = useState(groups[0]);
  return (
    <section id="technologies" aria-labelledby="techTitle">
      <div className="wrap">
        <div className="tag">Our tech stack</div>
        <div className="techHead">
          <h2 id="techTitle">Technologies we use</h2>
          <Filters
            items={groups}
            group="technologies"
            value={filter}
            choose={set}
          />
        </div>
        <ul className="toolGrid" id="techItems" aria-live="polite">
          {tech
            .filter(([i]) => filter === "All" || groups[i] === filter)
            .map(([, image, name, role]) => (
              <li key={name}>
                <img src={image} alt="" width="42" height="42" />
                <div>
                  <strong>{name}</strong>
                  <small>{role}</small>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
function Example({ index: i }) {
  const [title, items] = examples[i];
  return (
    <div className="example" aria-live="polite">
      <div className="mock">
        <div className="mockHead">
          {title}
          <small>Example</small>
        </div>
        <div className="sample7">
          {i === 0 &&
            items.map((name, k) => (
              <div className="gantt" key={name}>
                <label>{name}</label>
                <div>
                  <i
                    style={{
                      "--left": [0, 18, 39, 83][k] + "%",
                      "--length": [17, 20, 43, 17][k] + "%",
                    }}
                  />
                </div>
              </div>
            ))}
          {i === 1 && (
            <div className="screens">
              {items.map((name) => (
                <div key={name}>
                  {name}
                  <i />
                  <hr />
                  <hr />
                  <hr />
                </div>
              ))}
            </div>
          )}
          {i === 2 && (
            <div className="board7">
              {items.map((name, k) => (
                <div key={name}>
                  {name}
                  <div>{["Data export", "Search filters", "Sign in"][k]}</div>
                  <div>{["Analytics", "User roles", "Navigation"][k]}</div>
                </div>
              ))}
            </div>
          )}
          {i === 3 &&
            items.map((s) => (
              <div className="task7" key={s}>
                ✓ &nbsp;{s}
              </div>
            ))}
        </div>
        <div className="deliver7">
          Deliverable &nbsp; · &nbsp; {phases[i][1]}
        </div>
      </div>
    </div>
  );
}
export function Process() {
  const [index, set] = useState(0);
  return (
    <section id="process" className="wrap">
      <div className="tag">Our process</div>
      <h2>How we work</h2>
      <div className="journey">
        <div className="steps" role="group" aria-label="Project stages">
          {steps.map((s, i) => (
            <button key={s.n} aria-pressed={index === i} onClick={() => set(i)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={phases[i][0]} />
              </svg>
              <span>
                {s.n} &nbsp; {s.title}
              </span>
              <small>{s.text}</small>
            </button>
          ))}
        </div>
        <Example index={index} />
      </div>
    </section>
  );
}
