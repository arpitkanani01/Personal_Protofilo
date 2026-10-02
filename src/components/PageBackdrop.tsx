interface PageBackdropProps {
  /** How far down the page the backdrop reaches. */
  height?: string;
}

/**
 * The grid and colour field that sits behind the top of a page. Purely
 * decorative, non-interactive, and never covers content.
 */
export function PageBackdrop({ height = "620px" }: PageBackdropProps) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 overflow-hidden"
      style={{ height }}
      aria-hidden="true"
    >
      <div className="bg-mesh absolute inset-0 opacity-80" />
      <div className="bg-grid-fine absolute inset-0 [mask-image:radial-gradient(120%_70%_at_50%_0%,#000_26%,transparent_74%)]" />
    </div>
  );
}
