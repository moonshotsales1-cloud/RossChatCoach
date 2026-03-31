export default function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-6">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-4 border-surface-container-highest border-t-primary animate-spin" />
        <div className="absolute inset-0 w-16 h-16 rounded-full bg-primary/10 blur-xl animate-pulse" />
      </div>
      <p className="text-on-surface-variant text-sm font-medium animate-pulse">{text}</p>
    </div>
  );
}
