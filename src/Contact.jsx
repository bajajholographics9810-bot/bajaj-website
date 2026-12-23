import React from "react";
import Social from "./Social";
import { services } from "./content";
function submit(e) {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  window.location.href =
    "mailto:info@bajajinfo.com?subject=" +
    encodeURIComponent("Project enquiry - " + data.get("Service")) +
    "&body=" +
    encodeURIComponent(
      Array.from(data, (entry) => entry.join(": ")).join("\n"),
    );
}
export function Contact({ service, setService }) {
  return (
    <section id="contact">
      <div className="wrap split">
        <div>
          <div className="tag">Contact</div>
          <h2>
            Tell us about
            <br />
            your project
          </h2>
          <a href="mailto:info@bajajinfo.com">info@bajajinfo.com ↗</a>
          <p>
            <a href="tel:+919667134561">+91 96671 34561</a> ·{" "}
            <a href="https://wa.me/919667134561">WhatsApp ↗</a>
          </p>
        </div>
        <form onSubmit={submit} aria-label="Project enquiry">
          <label>
            Full name
            <input
              required
              name="Name"
              autoComplete="name"
              placeholder="Your name"
              maxLength="100"
              pattern=".*\S.*"
            />
          </label>
          <label>
            Work email
            <input
              required
              name="Email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              maxLength="150"
            />
          </label>
          <label>
            Company <small>(optional)</small>
            <input
              name="Company"
              autoComplete="organization"
              placeholder="Company name"
              maxLength="120"
            />
          </label>
          <label>
            Service
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              name="Service"
              required
            >
              <option value="" disabled>
                Select a service
              </option>
              {services.map((s) => (
                <option key={s.title}>{s.title}</option>
              ))}
            </select>
          </label>
          <label className="wide">
            Project details
            <textarea
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.value.trim() ? "" : "Please describe your project.",
                )
              }
              required
              name="Details"
              rows="4"
              maxLength="1200"
              placeholder="What would you like to build?"
            ></textarea>
          </label>
          <button
            className="btn wide"
            type="submit"
            aria-describedby="sendHint"
          >
            Submit <span aria-hidden="true">→</span>
          </button>
          <small id="sendHint" className="wide">
            Your email app will open. Press Send there to complete your enquiry.
          </small>
        </form>
      </div>
    </section>
  );
}
export function Footer({ toTop }) {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <a href="#home" className="logo">
            <img src="icon.png" alt="" />
            <img src="word.png" alt="Bajaj Infocom" />
          </a>
          <p>
            Unit 820, Tower A, Spaze IT Park
            <br />
            Sector 49, Sohna Road, Gurugram
            <br />
            Haryana 122018, India
          </p>
          <a href="#location">Find our office ↗</a>
        </div>
        <div>
          <h3>Services</h3>
          <div id="serviceLinks">
            {services.map((s, i) => (
              <a key={s.title} href={"#service" + i}>
                {s.title}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3>Company</h3>
          <a href="#technologies">Technologies</a>
          <a href="#work">Our work</a>
          <a href="#process">How we work</a>
          <a href="#">Careers ↗</a>
          <a href="#contact">Project enquiry</a>
          <a href="#contact">Blogs</a>
        </div>
        <div>
          <h3>Get in touch</h3>
          <a href="mailto:info@bajajinfo.com">info@bajajinfo.com</a>
          <a href="tel:+919667134561">+91 96671 34561</a>
          <a href="https://wa.me/919667134561">WhatsApp ↗</a>
          <a href="https://www.google.com/maps/search/?api=1&amp;query=Spaze+IT+Park+Tower+A+Sector+49+Gurugram">
            Directions ↗
          </a>
        </div>
      </div>
      <div className="row wrap legal">
        <small>© 2026 Bajaj Infocom. All rights reserved.</small>
        <button onClick={toTop} className="top11" type="button">
          Back to top ↑
        </button>
        <Social />
      </div>
    </footer>
  );
}
