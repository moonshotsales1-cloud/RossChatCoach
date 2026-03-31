export default function GlassCard({ children, className = '', ...props }) {
  return (
    <div className={`liquid-glass rounded-lg ${className}`} {...props}>
      {children}
    </div>
  );
}
