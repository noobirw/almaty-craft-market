export default function ProductCard({ product, isFav, onToggleFav, onAddToCart }) {
  return (
    <article className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-44 object-cover"
      />

      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs text-violet-400">{product.category}</p>
          <h2 className="font-semibold text-white">{product.title}</h2>
          <p className="text-sm font-bold text-slate-200">
            {product.price.toLocaleString('ru-KZ')} ₸
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onToggleFav(product.id)}
            className={`px-3 py-2 rounded-lg text-sm cursor-pointer ${
              isFav
                ? 'bg-rose-600 text-white'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
          >
            {isFav ? 'В избранном' : 'В избранное'}
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="flex-1 px-3 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium text-white cursor-pointer"
          >
            В корзину
          </button>
        </div>
      </div>
    </article>
  );
}
