import React from "react";
import { profiles } from "./content";
const icons = {
  Facebook: (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M14 22V13H17L17.6 9.5H14V7Q14 5 16.3 5H18V2.1Q16 1.8 14.8 1.8Q10 1.8 10 7V9.5H7V13H10V22Z" />
    </svg>
  ),
  Instagram: (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.3" />
      </g>
      <circle cx="17.6" cy="6.6" r="1.25" />
    </svg>
  ),
  WhatsApp: (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        d="M3 21L4.4 16.3A9.3 9.3 0 1 1 7.7 19.7Z"
      />
      <path d="M8 7Q9 6 9.6 7.4L10.5 9.6L9.4 11Q10.8 13.5 13.3 14.4L14.6 13L17.4 14.3Q18 16.9 15 17Q9 16.1 7 10Q6.8 8.2 8 7" />
    </svg>
  ),
  LinkedIn: (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="5" cy="5" r="2.2" />
      <path d="M3 9H7V21H3ZM10 9H13.6V10.6Q15 8.4 18 8.8Q21.5 9 21.5 14V21H17.5V14Q17.5 12 15.7 12Q13.8 12 13.8 14.4V21H10Z" />
    </svg>
  ),
  YouTube: (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        d="M5 5Q12 4.3 19 5Q23 5 23 12Q23 19 19 19Q12 19.7 5 19Q1 19 1 12Q1 5 5 5M10 8.6V15.4L16 12Z"
      />
    </svg>
  ),
};
export default function Social() {
  return (
    <div className="networks" role="group" aria-label="Social media">
      {Object.entries(profiles).map(([name, url]) =>
        url ? (
          <a
            href={url}
            key={name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
          >
            {icons[name]}
          </a>
        ) : (
          <span key={name} role="img" aria-label={name}>
            {icons[name]}
          </span>
        ),
      )}
    </div>
  );
}
