import { Check, Copy, ShoppingBag } from '@phosphor-icons/react';
import type { ShoppingListItem } from '../../types/mealPlan.types';

interface ShoppingListPanelProps {
  items: ShoppingListItem[];
  onToggleItem: (itemId: string) => void;
  onCopyList: () => void;
}

export function ShoppingListPanel({
  items,
  onToggleItem,
  onCopyList,
}: ShoppingListPanelProps) {
  const checkedCount = items.filter((item) => item.isChecked).length;

  return (
    <aside
      aria-labelledby="bevasarlolista-cim"
      className="space-y-4 rounded-3xl border border-caramel-brand bg-butter p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-ink-primary">
          <ShoppingBag size={22} weight="fill" aria-hidden="true" className="text-olive-action" />
          <h2 id="bevasarlolista-cim" className="heading-5">
            Mentes bevásárlólista
          </h2>
        </div>
        {items.length > 0 && (
          <span className="caption-3 tabular-nums text-caramel-ink">
            {checkedCount} / {items.length} kész
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <p className="body-6 rounded-xl border border-caramel-brand/40 bg-canvas p-4 text-ink-secondary">
          Adj hozzá legalább egy fogást a heti tervhez, és itt automatikusan megjelennek az
          összesített, mentesített alapanyagok.
        </p>
      ) : (
        <>
          <ul className="space-y-2" aria-live="polite">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onToggleItem(item.id)}
                  aria-pressed={item.isChecked}
                  className="focus-ring-aaa flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border border-stone bg-canvas px-3 py-2 text-left transition-colors duration-300 ease-editorial hover:bg-card active:scale-[0.98]"
                >
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        item.isChecked
                          ? 'border-olive-action bg-olive-action text-butter'
                          : 'border-olive-brand bg-canvas text-transparent'
                      }`}
                    >
                      <Check size={14} weight="bold" />
                    </span>
                    <span
                      className={`body-5 ${
                        item.isChecked ? 'text-ink-secondary line-through' : 'text-ink-primary'
                      }`}
                    >
                      {item.name}
                    </span>
                  </span>
                  <span className="body-4 shrink-0 tabular-nums text-ink-primary">
                    {item.totalAmount} {item.unit}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onCopyList}
            className="button-sm focus-ring-aaa inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-olive-action px-4 py-2 text-butter transition-colors duration-300 ease-editorial hover:bg-olive-hover active:scale-[0.98]"
          >
            <Copy size={18} weight="bold" aria-hidden="true" />
            <span>Lista másolása vágólapra</span>
          </button>
        </>
      )}
    </aside>
  );
}
