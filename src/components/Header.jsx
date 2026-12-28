export default function Header({
  search,
  onSearchChange,
  favCount,
  cartCount,
  onOpenCart,
  onToggleFavView,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090b14]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3.5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold text-white shadow-lg shadow-violet-500/30">
              A
            </span>
            <h1 className="bg-gradient-to-r from-white to-violet-200 bg-clip-text text-lg font-extrabold tracking-tight text-transparent">
              Almaty Craft Market
            </h1>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onToggleFavView}
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10"
            >
              ♥ {favCount}
            </button>
            <button
              onClick={onOpenCart}
              className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-violet-600/30 transition hover:brightness-110"
            >
              Корзина ({cartCount})
            </button>
          </div>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Найти пиалу, плед, свечу..."
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/40 outline-none transition focus:border-violet-500 focus:bg-white/10 md:max-w-md"
        />

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            onClick={onToggleFavView}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/10"
          >
            Избранное ({favCount})
          </button>
          <button
            onClick={onOpenCart}
            className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110 active:scale-95"
          >
            Корзина ({cartCount})
          </button>
        </div>
      </div>
    </header>
  );
}
