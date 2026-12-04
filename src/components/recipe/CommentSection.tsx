import type { FormEvent } from 'react';
import { Flag, PaperPlaneRight, Trash } from '@phosphor-icons/react';
import type { RecipeComment } from '../../types/recipe.types';
import { AccessibleErrorMessage } from '../common/AccessibleErrorMessage';

const MAX_COMMENT_CHARS = 800;

interface CommentSectionProps {
  comments: (RecipeComment & { isOwn?: boolean })[];
  authorName: string;
  commentBody: string;
  errorMessage: string;
  statusMessage: string;
  reportedIds: string[];
  onAuthorChange: (value: string) => void;
  onBodyChange: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
  onDeleteOwn: (commentId: string) => void;
  onReport: (commentId: string) => void;
}

function CommentItemCard({
  comment,
  isReported,
  onDeleteOwn,
  onReport,
}: {
  comment: RecipeComment & { isOwn?: boolean };
  isReported: boolean;
  onDeleteOwn: (id: string) => void;
  onReport: (id: string) => void;
}) {
  const initial = comment.authorName.trim().charAt(0).toUpperCase() || 'K';

  return (
    <li className="space-y-2 rounded-2xl border border-stone bg-canvas p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="body-4 flex h-10 w-10 items-center justify-center rounded-full bg-butter text-olive-action"
          >
            {initial}
          </span>
          <div>
            <p className="title-4 text-ink-primary">{comment.authorName}</p>
            <p className="caption-5 tabular-nums text-ink-secondary">{comment.createdAt}</p>
          </div>
        </div>
        {comment.isOwn ? (
          <button
            type="button"
            onClick={() => onDeleteOwn(comment.id)}
            aria-label="Saját vélemény törlése"
            className="focus-ring-aaa flex h-11 w-11 items-center justify-center rounded-full text-ink-secondary hover:bg-danger-bg hover:text-danger-ink"
          >
            <Trash size={16} weight="regular" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            disabled={isReported}
            onClick={() => onReport(comment.id)}
            className="caption-4 focus-ring-aaa inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 text-ink-secondary hover:bg-card disabled:opacity-50"
          >
            <Flag size={14} weight="regular" aria-hidden="true" />
            <span>{isReported ? 'Jelentve' : 'Jelentés'}</span>
          </button>
        )}
      </div>
      <p className="body-5 text-ink-secondary">{comment.body}</p>
    </li>
  );
}

export function CommentSection({
  comments,
  authorName,
  commentBody,
  errorMessage,
  statusMessage,
  reportedIds,
  onAuthorChange,
  onBodyChange,
  onSubmit,
  onDeleteOwn,
  onReport,
}: CommentSectionProps) {
  return (
    <section aria-labelledby="kommentek-cim" className="space-y-5 rounded-3xl border border-stone bg-card p-6">
      <h2 id="kommentek-cim" className="heading-5 text-ink-primary">
        Vélemények ({comments.length})
      </h2>

      {comments.length === 0 ? (
        <p className="body-6 rounded-2xl border border-stone bg-canvas p-4 text-ink-secondary">
          Még nem érkezett vélemény ehhez a recepthez. Oszd meg bátran, hogyan sikerült.
        </p>
      ) : (
        <ul className="space-y-3">
          {comments.map((comment) => (
            <CommentItemCard
              key={comment.id}
              comment={comment}
              isReported={reportedIds.includes(comment.id)}
              onDeleteOwn={onDeleteOwn}
              onReport={onReport}
            />
          ))}
        </ul>
      )}

      <form onSubmit={onSubmit} noValidate className="space-y-3 border-t border-stone pt-4">
        <div className="space-y-1">
          <label htmlFor="komment-nev" className="caption-1 block text-ink-secondary">
            Neved (opcionális)
          </label>
          <input
            id="komment-nev"
            type="text"
            maxLength={40}
            value={authorName}
            onChange={(e) => onAuthorChange(e.target.value)}
            placeholder="Például: Katalin"
            className="body-5 focus-ring-aaa min-h-[48px] w-full max-w-xs rounded-full border border-stone bg-canvas px-4 py-2 text-ink-primary placeholder:text-ink-secondary"
          />
        </div>

        <div className="flex items-end gap-2">
          <div className="flex-1 space-y-1">
            <label htmlFor="komment-szoveg" className="sr-only">
              Vélemény írása
            </label>
            <textarea
              id="komment-szoveg"
              rows={2}
              maxLength={MAX_COMMENT_CHARS}
              value={commentBody}
              onChange={(e) => onBodyChange(e.target.value)}
              placeholder="Vélemény írása..."
              className="body-5 focus-ring-aaa w-full rounded-2xl border border-stone bg-canvas px-4 py-3 text-ink-primary placeholder:text-ink-secondary"
            />
          </div>
          <button
            type="submit"
            aria-label="Vélemény elküldése"
            className="focus-ring-aaa flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-olive-action text-butter transition-colors duration-300 ease-editorial hover:bg-olive-hover active:scale-[0.98]"
          >
            <PaperPlaneRight size={20} weight="fill" aria-hidden="true" />
          </button>
        </div>

        <AccessibleErrorMessage id="komment-hiba" message={errorMessage} />
        {statusMessage && (
          <p role="status" aria-live="polite" className="caption-1 text-olive-action">
            {statusMessage}
          </p>
        )}
      </form>
    </section>
  );
}
