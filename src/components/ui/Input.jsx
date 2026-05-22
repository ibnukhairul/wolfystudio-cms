export function Input({ className = "", ...props }) {
  return (
    <input
      className={`w-full px-3 py-2 rounded-lg border bg-panel border-border 
        text-text-primary placeholder:text-text-muted focus:outline-none 
        focus:ring-2 focus:ring-purple-core/50 transition-all ${className}`}
      {...props}
    />
  )
}