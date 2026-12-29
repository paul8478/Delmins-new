import "./pill.css";

export const PillArrow = () => (
  <svg viewBox="0 0 26 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 8.500h22c-3.500-.7-5.800-2.500-7-5" />
  </svg>
);

/* The one button used all over the site: a rounded pill with an arrow.
   tone: black | ink | gold | green | maroon | cream | line (outline only).
   href makes it a link; back turns the arrow round and puts it first; small is for tight places. */
export default function Pill({ tone = "ink", href, small, back, plain, className = "", children, ...rest }) {
  const arrow = !plain && <PillArrow />;
  const props = { className: ["pill", "is-" + tone, small && "is-small", back && "is-back", className].filter(Boolean).join(" "), ...rest };
  const inside = back ? <>{arrow}{children}</> : <>{children}{arrow}</>;
  return href ? <a href={href} target="_blank" rel="noreferrer" {...props}>{inside}</a> : <button {...props}>{inside}</button>;
}
