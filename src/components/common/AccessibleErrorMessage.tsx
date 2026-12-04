import { WarningCircle } from '@phosphor-icons/react';

interface AccessibleErrorMessageProps {
  id: string;
  message: string;
}

export function AccessibleErrorMessage({ id, message }: AccessibleErrorMessageProps) {
  if (!message) return null;

  return (
    <div
      id={id}
      role="alert"
      aria-live="assertive"
      className="mt-2 flex items-center gap-2 rounded-lg border border-danger-border bg-danger-bg p-3 text-danger-ink"
    >
      <WarningCircle size={20} weight="fill" aria-hidden="true" className="shrink-0" />
      <span className="body-4">{message}</span>
    </div>
  );
}
