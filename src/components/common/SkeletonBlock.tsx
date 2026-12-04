interface SkeletonBlockProps {
  className?: string;
  label?: string;
}

export function SkeletonBlock({
  className = 'h-6 w-full',
  label = 'Tartalom betöltése folyamatban',
}: SkeletonBlockProps) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className={`animate-pulse rounded-lg bg-stone/70 ${className}`}
    />
  );
}
