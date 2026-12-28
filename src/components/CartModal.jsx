export default function CartModal({ isOpen, items, onClose, onInc, onDec, onRemove, onClear }) {
  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-lg font-bold text-white">Корзина</h2>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-slate-200 cursor-pointer"
          >
            Закрыть
          </button>
        </div>

        {items.length === 0 ? (
          <p className="text-slate-400 text-sm py-6 text-center">Корзина пока пуста.</p>
        ) : (
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl bg-slate-950 border border-slate-800 p-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">{item.title}</p>
                  <p className="text-xs text-slate-400">
                    {(item.price * item.qty).toLocaleString('ru-KZ')} ₸
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onDec(item.id)}
                    className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm cursor-pointer"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => onInc(item.id)}
                    className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="ml-1 px-2 py-1 rounded-lg bg-rose-950 hover:bg-rose-900 text-rose-300 text-xs cursor-pointer"
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
          <span className="text-sm text-slate-400">
            Итого: <strong className="text-white text-base">{total.toLocaleString('ru-KZ')} ₸</strong>
          </span>

          <div className="flex gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm cursor-pointer"
              >
                Очистить
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (items.length === 0) return;
                alert(`Заказ оформлен на ${total.toLocaleString('ru-KZ')} ₸`);
                onClear();
                onClose();
              }}
              disabled={items.length === 0}
              className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-sm font-medium cursor-pointer"
            >
              Оформить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
