import { useMemo, useState } from 'react';
import { Minus, Plus, Search, X } from 'lucide-react';
import {
  CATEGORY_LABELS,
  CHEF_IMAGE,
  DISHES,
  Dish,
  DishCategory,
  HERO_IMAGE,
  HIGHLIGHTS,
  REVIEWS,
  formatUZS,
} from './data/menu';
import { Header } from './components/Header';
import { DishImage } from './components/DishImage';
import { DishModal } from './components/DishModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ReservationSection } from './components/ReservationSection';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'barchasi' | DishCategory>('barchasi');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDish, setActiveDish] = useState<Dish | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [recentAddedName, setRecentAddedName] = useState<string | null>(null);

  const featuredDishes = useMemo(() => DISHES.filter((d) => d.featured), []);

  const filteredMenuDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DISHES.filter((dish) => {
      const matchesCategory =
        selectedCategory === 'barchasi' || dish.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        dish.ingredients.some((ing) => ing.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const getCartQuantity = (dishId: string): number => {
    const found = cartItems.find((i) => i.dish.id === dishId);
    return found ? found.quantity : 0;
  };

  const handleAddToCart = (dish: Dish, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.dish.id === dish.id);
      if (existing) {
        return prev.map((i) =>
          i.dish.id === dish.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { dish, quantity }];
    });
    setRecentAddedName(dish.name);
    window.setTimeout(() => {
      setRecentAddedName((current) => (current === dish.name ? null : current));
    }, 2600);
  };

  const handleUpdateQuantity = (dishId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.dish.id === dishId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (dishId: string) => {
    setCartItems((prev) => prev.filter((item) => item.dish.id !== dishId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#151615]">
      <Header cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center py-2">
              <p className="text-xs font-medium text-[#8F1D24] mb-4">
                Toshkent · Mualliflik Oshxonasi
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-semibold leading-[1.08] tracking-tight text-[#151615] text-balance mb-5">
                Ochiq olovda pishgan haqiqiy lazzat
              </h1>
              <p className="text-base sm:text-[17px] text-[#4A4945] leading-relaxed max-w-md mb-8">
                Mavsumiy fermer mahsulotlari, 28 kun yetiltirilgan marmar go‘shti va qo‘lda yoyilgan xamir taomlari — restoranda yoki uyingizga issiq holda.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#menyu"
                  className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] rounded-lg bg-[#8F1D24] text-white text-sm font-medium whitespace-nowrap hover:bg-[#75161C] active:scale-[0.98] transition-all duration-150"
                >
                  Menyuni ko‘rish
                </a>
                <a
                  href="#bron"
                  className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] rounded-lg border border-black/15 text-sm font-medium text-[#151615] whitespace-nowrap hover:bg-[#EFECE6] transition-colors duration-150"
                >
                  Stol band qilish
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[450px] rounded-xl overflow-hidden bg-[#EFECE6] border border-black/8">
                <DishImage
                  src={HERO_IMAGE}
                  alt="Appetit restoranining ochiq olovda pishirilgan steyk, yangi non va salatlar dasturxoni"
                  title="Appetit Dasturxoni"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Culinary Highlights Strip */}
          <div className="mt-12 lg:mt-14 border-y border-black/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
            {HIGHLIGHTS.map((item) => (
              <div key={item.title} className="py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                <p className="text-sm font-semibold text-[#151615] mb-1">{item.title}</p>
                <p className="text-xs text-[#5C5B57] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Signature Photographed Dishes */}
        <section id="maxsus" className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#8F1D24] mb-2">Oshpaz tanlovi</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#151615] text-balance">
                Eng ko‘p buyurtma qilinadigan taomlar
              </h2>
            </div>
            <p className="text-sm text-[#5C5B57] max-w-xs">
              Har bir taom buyurtma berilgan daqiqada yangi tayyorlanadi. Batafsil tarkib uchun taom ustiga bosing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredDishes.map((dish) => {
              const qtyInCart = getCartQuantity(dish.id);
              return (
                <article
                  key={dish.id}
                  className="group bg-white border border-black/8 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setActiveDish(dish)}
                    className="block w-full aspect-[4/3] overflow-hidden bg-[#EFECE6] text-left cursor-pointer"
                  >
                    <DishImage
                      src={dish.image || ''}
                      alt={dish.name}
                      title={dish.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5B57] mb-2">
                        <span>{dish.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{dish.weight}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{dish.prepTime}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveDish(dish)}
                        className="text-left cursor-pointer"
                      >
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#151615] group-hover:text-[#8F1D24] transition-colors mb-2">
                          {dish.name}
                        </h3>
                      </button>

                      <p className="text-sm text-[#4A4945] leading-relaxed line-clamp-2">
                        {dish.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-4 border-t border-black/8">
                      <span className="text-base sm:text-lg font-semibold text-[#151615] tabular-nums">
                        {formatUZS(dish.price)}
                      </span>

                      {qtyInCart > 0 ? (
                        <div className="inline-flex items-center border border-black/15 rounded-lg bg-[#F8F7F4]">
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(dish.id, -1)}
                            aria-label={`${dish.name} sonini kamaytirish`}
                            className="w-10 h-10 flex items-center justify-center hover:bg-[#EFECE6] rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-9 text-center text-sm font-semibold tabular-nums">
                            {qtyInCart}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(dish.id, 1)}
                            aria-label={`${dish.name} sonini oshirish`}
                            className="w-10 h-10 flex items-center justify-center hover:bg-[#EFECE6] rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAddToCart(dish, 1)}
                          className="px-4 py-2.5 min-h-[40px] rounded-lg bg-[#151615] text-white text-sm font-medium whitespace-nowrap hover:bg-[#8F1D24] active:scale-[0.98] transition-all duration-150 cursor-pointer"
                        >
                          Savatga qo‘shish
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Full Filterable Bistro Menu */}
        <section id="menyu" className="py-16 sm:py-20 border-t border-black/10 bg-[#EFECE6]/55">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-medium text-[#8F1D24] mb-2">To‘liq menyu</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#151615]">
                  Bistro taomnomasi
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Search input */}
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#5C5B57] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.75}
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Taom yoki masalliq izlash..."
                    aria-label="Taom yoki masalliq izlash"
                    className="w-full sm:w-64 pl-10 pr-9 py-2.5 min-h-[42px] rounded-lg bg-white border border-black/12 text-sm text-[#151615] placeholder:text-[#5C5B57] focus:outline-none focus:border-[#8F1D24]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Qidiruvni tozalash"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C5B57] hover:text-[#151615] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Category Filter Segmented Control */}
            <div
              role="tablist"
              aria-label="Taom toifalari"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E6E2DA] rounded-xl w-fit max-w-full mb-10"
            >
              {CATEGORY_LABELS.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 min-h-[38px] rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#151615] shadow-xs'
                        : 'text-[#4A4945] hover:text-[#151615]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {filteredMenuDishes.length === 0 ? (
              <div className="bg-white border border-black/8 rounded-xl p-10 text-center">
                <p className="font-display text-xl font-semibold text-[#151615] mb-2">
                  Mos keladigan taom topilmadi
                </p>
                <p className="text-sm text-[#5C5B57] mb-5">
                  Qidiruv so‘zini o‘zgartiring yoki barcha toifalarni ko‘ring.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('barchasi');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#151615] text-white text-sm font-medium hover:bg-black transition-colors cursor-pointer"
                >
                  Filterni tozalash
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredMenuDishes.map((dish) => {
                  const qtyInCart = getCartQuantity(dish.id);
                  return (
                    <div
                      key={dish.id}
                      className="bg-white border border-black/8 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-black/20 transition-colors duration-150"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-1.5">
                          <button
                            type="button"
                            onClick={() => setActiveDish(dish)}
                            className="text-left cursor-pointer group"
                          >
                            <h3 className="font-display text-lg sm:text-xl font-semibold text-[#151615] group-hover:text-[#8F1D24] transition-colors">
                              {dish.name}
                            </h3>
                          </button>
                          <span className="text-base font-semibold text-[#151615] tabular-nums whitespace-nowrap shrink-0">
                            {formatUZS(dish.price)}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5B57] mb-3">
                          <span>{dish.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{dish.weight}</span>
                          <span aria-hidden="true">·</span>
                          <span>{dish.dietaryNote}</span>
                        </div>

                        <p className="text-sm text-[#4A4945] leading-relaxed">{dish.description}</p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-black/8">
                        <button
                          type="button"
                          onClick={() => setActiveDish(dish)}
                          className="text-xs font-medium text-[#5C5B57] hover:text-[#151615] underline underline-offset-4 cursor-pointer"
                        >
                          Tarkibini ko‘rish
                        </button>

                        {qtyInCart > 0 ? (
                          <div className="inline-flex items-center border border-black/15 rounded-lg bg-[#F8F7F4]">
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(dish.id, -1)}
                              aria-label={`${dish.name} sonini kamaytirish`}
                              className="w-9 h-9 flex items-center justify-center hover:bg-[#EFECE6] rounded-l-lg cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold tabular-nums">
                              {qtyInCart}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(dish.id, 1)}
                              aria-label={`${dish.name} sonini oshirish`}
                              className="w-9 h-9 flex items-center justify-center hover:bg-[#EFECE6] rounded-r-lg cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleAddToCart(dish, 1)}
                            className="px-4 py-2 min-h-[38px] rounded-lg border border-black/15 text-xs font-semibold text-[#151615] whitespace-nowrap hover:bg-[#8F1D24] hover:text-white hover:border-[#8F1D24] transition-colors duration-150 cursor-pointer"
                          >
                            Savatga
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Chef's Story & Guest Reviews Dark Editorial Band */}
        <section id="oshxona" className="bg-[#141514] text-[#F8F7F4] py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-10">
              <div>
                <p className="text-xs font-medium text-[#D98288] tracking-wide mb-3">
                  Oshxona falsafasi
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white text-balance leading-tight mb-5">
                  Olov, sabr va mahalliy mavsumiy mahsulotlar
                </h2>
                <p className="text-base text-white/80 leading-relaxed tracking-[0.01em] max-w-xl">
                  Appetit oshxonasida muzlatilgan yarim tayyor mahsulotlar ishlatilmaydi. Go‘sht 28 kun maxsus kamerada yetiltiriladi, non har tong xamirturushda pishiriladi, souslar esa 12 soat davomida sekin qaynatiladi.
                </p>
              </div>

              {/* Adjacent Attributable Guest Proof */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-white/15">
                {REVIEWS.map((review) => (
                  <blockquote key={review.id} className="space-y-3">
                    <p className="text-sm text-white/85 leading-relaxed">
                      “{review.quote}”
                    </p>
                    <footer className="text-xs text-white/60">
                      <span className="font-semibold text-white">{review.author}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{review.role}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="w-full h-full min-h-[320px] lg:min-h-[440px] rounded-xl overflow-hidden border border-white/10 bg-[#1E201E]">
                <DishImage
                  src={CHEF_IMAGE}
                  alt="Appetit bosh oshpazi ochiq olovli pech yonida taom bezamoqda"
                  title="Ochiq olov oshxonasi"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Table Reservation Section */}
        <ReservationSection />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-black/10 bg-[#F8F7F4] py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm text-[#5C5B57]">
          <div>
            <span className="font-display text-lg font-semibold text-[#151615]">Appetit</span>
            <p className="text-xs mt-1">
              Tarasa Shevchenko ko‘chasi, 24 · Toshkent · Har kuni 09:00 – 23:30
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a href="#maxsus" className="hover:text-[#151615] transition-colors">
              Maxsus taomlar
            </a>
            <a href="#menyu" className="hover:text-[#151615] transition-colors">
              Menyu
            </a>
            <a href="#bron" className="hover:text-[#151615] transition-colors">
              Stol bron
            </a>
            <span>© 2026 Appetit</span>
          </div>
        </div>
      </footer>

      {/* Added-to-Cart Subtle Toast */}
      {recentAddedName && !isCartOpen && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-30 bg-[#151615] text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-4 border border-white/10 max-w-sm"
        >
          <p className="text-xs sm:text-sm truncate">
            <span className="font-medium">{recentAddedName}</span> savatga qo‘shildi
          </p>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="text-xs font-semibold text-[#F4B4B8] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Savatni ochish
          </button>
        </div>
      )}

      {/* Dish Quick-View Modal */}
      <DishModal
        dish={activeDish}
        onClose={() => setActiveDish(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
