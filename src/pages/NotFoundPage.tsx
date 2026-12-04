import { ArrowLeft, Compass } from '@phosphor-icons/react';

interface NotFoundPageProps {
  onBackHome: () => void;
}

export function NotFoundPage({ onBackHome }: NotFoundPageProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4 text-ink-primary">
      <main
        id="tartalom"
        className="w-full max-w-lg space-y-6 rounded-3xl border border-stone bg-card p-8 text-center"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-stone bg-butter text-olive-action">
          <Compass size={28} weight="regular" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="caption-3 text-caramel-ink uppercase tracking-wide">404 hiba</p>
          <h1 className="heading-3 text-ink-primary">Ez a receptoldal nem található</h1>
          <p className="body-3 text-ink-secondary">
            A keresett hivatkozás hibás lehet, vagy az oldal időközben áthelyezésre került.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="button-md focus-ring-aaa inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-olive-action px-6 py-3 text-butter transition-colors duration-300 ease-editorial hover:bg-olive-hover active:scale-[0.98]"
        >
          <ArrowLeft size={18} weight="bold" aria-hidden="true" />
          Vissza a főoldalra
        </button>
      </main>
    </div>
  );
}
