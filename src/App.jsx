import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import CartModal from "./components/CartModal";

const PRODUCTS = [
  {
    id: 1,
    title: "Керамическая пиала «Алатау»",
    category: "Керамика",
    price: 8500,
    image:
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    title: "Кожаный картхолдер ручной работы",
    category: "Кожа",
    price: 14000,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    title: "Шерстяной плед в национальном стиле",
    category: "Текстиль",
    price: 29500,
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    title: "Свеча с ароматом степных трав",
    category: "Декор",
    price: 6200,
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80",
  },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("acm_favs")) || [];
    } catch {
      return [];
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("acm_cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("acm_favs", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("acm_cart", JSON.stringify(cart));
  }, [cart]);

  const toggleFav = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchFav = onlyFavs ? favorites.includes(p.id) : true;
      return matchSearch && matchFav;
    });
  }, [search, onlyFavs, favorites]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-[#090b14] text-white">
      {/* Фоновое свечение */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute top-40 right-1/4 h-72 w-72 rounded-full bg-fuchsia-600/15 blur-3xl" />
      </div>

      <Header
        search={search}
        onSearchChange={setSearch}
        favCount={favorites.length}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onToggleFavView={() => setOnlyFavs((v) => !v)}
      />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-violet-950/60 via-[#111524] to-fuchsia-950/40 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Авторские товары мастеров Алматы
            </h2>
            <p className="mt-1 text-sm text-white/65">
              Керамика, кожа, текстиль и декор ручной работы с доставкой по городу.
            </p>
          </div>
          <button
            onClick={() => setOnlyFavs((v) => !v)}
            className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
              onlyFavs
                ? "border-fuchsia-400/60 bg-fuchsia-500/20 text-fuchsia-200"
                : "border-white/15 bg-white/5 text-white hover:bg-white/10"
            }`}
          >
            {onlyFavs ? "Показать все" : "Только избранное"}
          </button>
        </div>

        <div className="mb-4 flex items-center justify-between text-sm text-white/60">
          <span>Найдено товаров: {filteredProducts.length}</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-10 text-center text-white/60">
            По вашему запросу ничего не найдено.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFav={favorites.includes(product.id)}
                onToggleFav={toggleFav}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        )}
      </main>

      {isCartOpen && (
        <CartModal
          items={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          onClear={clearCart}
        />
      )}
    </div>
  );
}
