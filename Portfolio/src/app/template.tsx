/** Re-mounts on every navigation: a charcoal curtain lifts and the page rises in. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="curtain" aria-hidden="true" />
      <div className="page">{children}</div>
    </>
  );
}
