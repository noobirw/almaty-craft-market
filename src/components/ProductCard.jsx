export default function ProductCard({
  product,
  isFav,
  onToggleFav,
  onAddToCart,
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111524]/80 shadow-xl shadow-black/30 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-violet-900/20">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
  <img
    src={product.image}
    alt={product.title}
    loading="lazy"
    className="h-full w-full object-cover brightness-95 contrast-105 saturate-125 transition duration-500 group-hover:scale-105"
  />
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090b14]/65 via-transparent to-black/20" />
  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
    {product.category}
  </span>
</div>


      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex-1">
          <h2 className="text-base font-semibold leading-snug text-white">
            {product.title}
          </h2>
          <p className="mt-1.5 text-lg font-extrabold text-violet-300">
            {product.price.toLocaleString("ru-RU")} ₸
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onToggleFav(product.id)}
            className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition sm:text-sm ${
              isFav
                ? "border-fuchsia-500/60 bg-fuchsia-500/20 text-fuchsia-200 hover:bg-fuchsia-500/30"
                : "border-white/15 bg-white/5 text-white/85 hover:bg-white/10"
            }`}
          >
            {isFav ? "В избранном" : "В избранное"}
          </button>
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-2 text-xs font-semibold text-white shadow-md shadow-violet-600/25 transition hover:brightness-110 active:scale-95 sm:text-sm"
          >
            В корзину
          </button>
        </div>
      </div>
    </article>
  );
}
