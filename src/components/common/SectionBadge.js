import React from "react";

const Star = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    className="text-primary"
  >
    <path
      d="M6.63.34c.04-.45.7-.45.74 0l.36 4.05a.41.41 0 0 0 .61.25l3.11-2.61c.35-.3.82.18.51.52L9.36 5.67a.41.41 0 0 0 .25.61l4.05.36c.45.04.45.7 0 .74l-4.05.36a.41.41 0 0 0-.25.61l2.61 3.11c.3.35-.18.82-.52.51L8.33 9.36a.41.41 0 0 0-.61.25l-.36 4.05c-.04.45-.7.45-.74 0l-.36-4.05a.41.41 0 0 0-.61-.25L2.55 11.97c-.35.3-.82-.18-.52-.52l2.61-3.11a.41.41 0 0 0-.25-.61L.34 7.37c-.45-.04-.45-.7 0-.74l4.05-.36a.41.41 0 0 0 .25-.61L2.03 2.55c-.3-.35.18-.82.52-.51l3.11 2.61a.41.41 0 0 0 .61-.25L6.63.34Z"
      fill="currentColor"
    />
  </svg>
);

const SectionBadge = ({ text }) => (
  <div className="section-badge">
    <Star />
    {text}
    <Star />
  </div>
);

export default SectionBadge;