/** A monochrome link arrow that won't render as emoji on iOS. */
export default function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ verticalAlign: "-0.125em", flexShrink: 0 }}
    >
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  );
}
