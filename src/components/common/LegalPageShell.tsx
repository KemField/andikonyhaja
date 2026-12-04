import { ArrowLeft } from '@phosphor-icons/react';

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  updatedAt: string;
  onBackHome: () => void;
  children: React.ReactNode;
}

export function LegalPageShell({
  eyebrow,
  title,
  updatedAt,
  onBackHome,
  children,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen bg-canvas text-ink-primary">
      <main id="tartalom" className="mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
        <button
          type="button"
          onClick={onBackHome}
          className="button-sm focus-ring-aaa mb-8 inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone bg-card px-4 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-butter active:scale-[0.98]"
        >
          <ArrowLeft size={18} weight="bold" aria-hidden="true" />
          Vissza a főoldalra
        </button>

        <article className="space-y-8 rounded-3xl border border-stone bg-card p-6 md:p-10">
          <header className="space-y-3 border-b border-stone pb-6">
            <p className="caption-3 text-caramel-ink uppercase tracking-wide">{eyebrow}</p>
            <h1 className="heading-2 text-ink-primary">{title}</h1>
            <p className="caption-2 text-ink-secondary">Hatályos: {updatedAt}</p>
          </header>
          <div className="space-y-6">{children}</div>
        </article>
      </main>
    </div>
  );
}
