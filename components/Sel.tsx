/** A design-tool selection frame around its children. */
export default function Sel({ children, label, className = "" }: { children: React.ReactNode; label?: string; className?: string }) {
  return (
    <div className={`sel ${className}`}>
      <i aria-hidden /><i aria-hidden /><i aria-hidden /><i aria-hidden />
      {label && <span className="sel-tag">{label}</span>}
      {children}
    </div>
  );
}
