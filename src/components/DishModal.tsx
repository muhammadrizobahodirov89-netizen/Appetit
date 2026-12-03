import { useEffect, useState } from 'react';
import { Minus, Plus, X, UtensilsCrossed } from 'lucide-react';
import { Dish, formatUZS } from '../data/menu';
import { DishImage } from './DishImage';

interface DishModalProps {
  dish: Dish | null;
  onClose: () => void;
  onAddToCart: (dish: Dish, quantity: number) => void;
}

export function DishModal({ dish, onClose, onAddToCart }: DishModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [dish?.id]);

  useEffect(() => {
    if (!dish) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  const handleConfirm = () => {
    onAddToCart(dish, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-[#F8F7F4] border border-black/10 rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Oynani yopish"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-[#F8F7F4]/90 border border-black/10 flex items-center justify-center text-[#151615] hover:bg-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.75} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {dish.image ? (
            <div className="md:col-span-5 bg-[#EFECE6]">
              <DishImage
                src={dish.image}
                alt={dish.name}
                title={dish.name}
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
          ) : (
            <div className="md:col-span-5 bg-[#151615] text-[#F8F7F4] p-8 flex flex-col justify-between min-h-[220px]">
              <div className="flex items-center gap-2 text-xs text-white/60">
                <span>{dish.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{dish.weight}</span>
              </div>
              <div className="my-6">
                <UtensilsCrossed className="w-8 h-8 text-[#D4A373] mb-4" strokeWidth={1.35} />
                <p className="font-display text-2xl leading-snug text-white text-balance">
                  {dish.name}
                </p>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">{dish.dietaryNote}</p>
            </div>
          )}

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5B57] mb-2">
                <span>{dish.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{dish.weight}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{dish.prepTime}</span>
              </div>

              <h3
                id="dish-modal-title"
                className="font-display text-2xl font-semibold text-[#151615] text-balance mb-3"
              >
                {dish.name}
              </h3>

              <p className="text-sm text-[#4A4945] leading-relaxed mb-5">{dish.description}</p>

              <div className="border-t border-black/8 pt-4 mb-4">
                <h4 className="text-xs font-semibold text-[#151615] mb-2.5">Tarkibi</h4>
                <ul className="space-y-1.5 text-sm text-[#4A4945]">
                  {dish.ingredients.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#8F1D24] mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[#5C5B57] leading-relaxed border-t border-black/8 pt-3">
                <span className="font-semibold text-[#151615]">Oshpaz tavsiyasi: </span>
                {dish.chefNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
              <div>
                <p className="text-xs text-[#5C5B57] mb-0.5">Jami narx</p>
                <p className="text-lg font-semibold text-[#151615] tabular-nums">
                  {formatUZS(dish.price * quantity)}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-black/15 rounded-lg bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Miqdorni kamaytirish"
                    className="w-10 h-10 flex items-center justify-center text-[#151615] hover:bg-[#EFECE6] rounded-l-lg transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Miqdorni oshirish"
                    className="w-10 h-10 flex items-center justify-center text-[#151615] hover:bg-[#EFECE6] rounded-r-lg transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleConfirm}
                  className="px-5 py-2.5 min-h-[42px] rounded-lg bg-[#8F1D24] text-white text-sm font-medium whitespace-nowrap hover:bg-[#75161C] active:scale-[0.98] transition-all duration-150 cursor-pointer"
                >
                  Savatga qo‘shish
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
