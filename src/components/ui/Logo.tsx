/** Official logo. `mark` is the wordmark; `full` adds "Café lounge - Restaurant, Menzah 9". */
export function Logo({
  variant = "mark",
  className = "",
}: {
  variant?: "mark" | "full";
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox={variant === "mark" ? "0 0 1533 1100" : "0 0 1540 1197"}
      className={`fill-current ${className}`}
    >
      <use href={`/images/branding/logo.svg#${variant}`} />
    </svg>
  );
}
