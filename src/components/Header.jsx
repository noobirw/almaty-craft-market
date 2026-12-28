export default function Header({ search, onSearchChange, favCount, cartCount, onOpenCart }) {
  return (
    <header className="sticky top-0 z-10 bg-slate-900/90 backdrop-blur border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <h1 className="text-lg font-bold text-white whitespace-nowrap">
          Almaty Craft Market
        </h1>

        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Поиск товаров..."
          className="w-full max-w-sm px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-violet-500"
        />

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-white cursor-pointer"
          >
            Избранное ({favCount})
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium text-white cursor-pointer"
          >
            Корзина ({cartCount})
          </button>
        </div>
      </div>
    </header>
  );
}
