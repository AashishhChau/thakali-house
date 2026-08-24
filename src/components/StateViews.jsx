export function LoadingState({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-ink-soft" role="status" aria-live="polite">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-rice-line border-t-sindoor" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function ErrorState({ message = "Something went wrong.", onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center" role="alert">
      <p className="font-medium text-sindoor">{message}</p>
      <p className="text-sm text-ink-soft">Please try again.</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-secondary mt-1">
          Retry
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = "Nothing here yet", description }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
      <p className="font-display text-lg font-semibold">{title}</p>
      {description && <p className="text-sm text-ink-soft max-w-sm">{description}</p>}
    </div>
  );
}
