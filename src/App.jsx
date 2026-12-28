import { useEffect, useState } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CartModal from './components/CartModal';
import heroImg from './assets/hero.png';

const PRODUCTS = [
  { id: 1, title: 'Керамическая пиала «Алатау»', category: 'Керамика', price: 8500, image: heroImg },
  { id: 2, title: 'Кожаный картхолдер ручной работы', category: 'Кожа', price: 14000, image: heroImg },
  { id: 3, title: 'Шерстяной плед в национальном стиле', category: 'Текстиль', price: 29500, image: heroImg },
  { id: 4, title: 'Свеча с ароматом степных трав', category: 'Декор', price: 6200, image: heroImg },
];

export default function App() {
  const [search, setSearch] = useState('');
  const [onlyFavs, setOnlyFavs] = useState(false);

  const [favIds, setFavIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('acm_favs') || '[]');
    } catch {
      return [];
    }
  });

  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('acm_cart') || '[]');
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('acm_favs', JSON.stringify(favIds));
  }, [favIds]);

  useEffect(() => {
    localStorage.setItem('acm_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const filteredProducts = PRODUCTS.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.trim().toLowerCase());
    const matchesFav = !onlyFavs || favIds.includes(item.id);
    return matchesSearch && matchesFav;
  });

  function handleToggleFav(id) {
    setFavIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  }

  function handleAddToCart(product) {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function handleInc(id) {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
    );
  }

  function handleDec(id) {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  }

  function handleRemove(id) {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header
        search={search}
        onSearchChange={setSearch}
        favCount={favIds.length}
        cartCount={totalCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            {onlyFavs ? 'Показано избранное' : 'Все товары'}: {filteredProducts.length}
          </p>
          <button
            type="button"
            onClick={() => setOnlyFavs((v) => !v)}
            className={`px-3 py-1.5 rounded-lg text-sm cursor-pointer ${
              onlyFavs
                ? 'bg-rose-600 text-white'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
          >
            {onlyFavs ? 'Показать все' : 'Только избранное'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFav={favIds.includes(product.id)}
              onToggleFav={handleToggleFav}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="text-slate-400 text-sm">Ничего не найдено.</p>
        )}
      </main>

      <CartModal
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onInc={handleInc}
        onDec={handleDec}
        onRemove={handleRemove}
        onClear={() => setCartItems([])}
      />
    </div>
  );
}
