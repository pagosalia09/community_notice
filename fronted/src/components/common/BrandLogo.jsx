import React from "react";

const BrandLogo = ({ compact = false, light = false }) => (
  <span className={`brand-logo${compact ? " brand-logo-compact" : ""}${light ? " brand-logo-light" : ""}`}>
    <svg className="brand-logo-mark" viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="brandLogoGradient" x1="4" y1="3" x2="44" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#557dff" />
          <stop offset=".55" stopColor="#3659d9" />
          <stop offset="1" stopColor="#263fa8" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="14" fill="url(#brandLogoGradient)" />
      <path d="M5 12a11 11 0 0 1 16-9" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="16.5" r="4.5" fill="#fff" />
      <circle cx="13.5" cy="20" r="3.5" fill="#c7d8ff" />
      <circle cx="34.5" cy="20" r="3.5" fill="#aee9d8" />
      <path d="M13 36c0-6.1 4.9-11 11-11s11 4.9 11 11v1H13v-1Z" fill="#fff" />
      <path d="M7.5 35.5c0-4.5 2.8-8.1 6.8-9.2 1.5 1.2 2.6 2.7 3.2 4.5a13.4 13.4 0 0 0-2.5 6.2H7.5v-1.5Z" fill="#8ec8ff" />
      <path d="M40.5 35.5c0-4.5-2.8-8.1-6.8-9.2-1.5 1.2-2.6 2.7-3.2 4.5a13.4 13.4 0 0 1 2.5 6.2h7.5v-1.5Z" fill="#6bd0b2" />
    </svg>
    <span className="brand-logo-wordmark">
      <strong>Community</strong>
      <span>Notice Board</span>
    </span>
  </span>
);

export default BrandLogo;
