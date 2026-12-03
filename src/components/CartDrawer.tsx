import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Dish, formatUZS } from '../data/menu';
import { DishImage } from './DishImage';

export interface CartItem {
  dish: Dish;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
}

interface SubmittedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  total: number;
  items: CartItem[];
}

const FREE_DELIVERY_THRESHOLD = 300000;
const DELIVERY_FEE = 25000;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'naqd' | 'karta'>('karta');
  const [note, setNote] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryCost = items.length === 0 || qualifiesFreeDelivery ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryCost;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.trim().length < 9 || !address.trim()) {
      setErrorMessage('Iltimos, ism, telefon raqami va yetkazib berish manzilini to‘liq kiriting.');
      return;
    }
    setErrorMessage('');
    const orderNum = `AP-${Math.floor(1040 + Math.random() * 8900)}`;
    setSubmittedOrder({
      orderNumber: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod: paymentMethod === 'karta' ? 'Kuryer terminal / karta orqali' : 'Yetkazilganda naqd',
      total,
      items: [...items],
    });
    onClearCart();
    setStep('confirmed');
  };

  const handleResetAfterConfirm = () => {
    setSubmittedOrder(null);
    setStep('cart');
    setCustomerName('');
    setPhone('+998 ');
    setAddress('');
    setNote('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Buyurtma savati"
    >
      <div
        className="w-full max-w-md h-full bg-[#F8F7F4] border-l border-black/10 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#151615]">
              {step === 'cart' && 'Buyurtma savati'}
              {step === 'checkout' && 'Yetkazib berish ma’lumotlari'}
              {step === 'confirmed' && 'Buyurtma tasdiqlandi'}
            </h2>
            {step === 'cart' && items.length > 0 && (
              <p className="text-xs text-[#5C5B57] mt-0.5 tabular-nums">
                {items.reduce((acc, i) => acc + i.quantity, 0)} ta taom tanlangan
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Savatni yopish"
            className="w-10 h-10 rounded-lg border border-black/10 flex items-center justify-center text-[#151615] hover:bg-[#EFECE6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && submittedOrder ? (
            <div className="py-4 space-y-6">
              <div className="p-5 rounded-xl bg-white border border-black/10">
                <div className="flex items-center gap-2.5 text-[#1B5E3A] mb-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-semibold">
                    Buyurtma #{submittedOrder.orderNumber} qabul qilindi
                  </span>
                </div>
                <p className="text-sm text-[#4A4945] leading-relaxed">
                  Oshxonamiz buyurtmangizni tayyorlashni boshladi. Taxminiy yetkazib berish vaqti: 30–35 daqiqa.
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-black/8">
                  <span className="text-[#5C5B57]">Mijoz</span>
                  <span className="font-medium text-[#151615]">{submittedOrder.customerName}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-black/8">
                  <span className="text-[#5C5B57]">Telefon</span>
                  <span className="font-medium text-[#151615] tabular-nums">{submittedOrder.phone}</span>
                </div>
                <div className="flex justify-between gap-4 py-2 border-b border-black/8">
                  <span className="text-[#5C5B57] shrink-0">Manzil</span>
                  <span className="font-medium text-[#151615] text-right">{submittedOrder.address}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-black/8">
                  <span className="text-[#5C5B57]">To‘lov turi</span>
                  <span className="font-medium text-[#151615]">{submittedOrder.paymentMethod}</span>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#5C5B57] mb-3">Buyurtma tarkibi</h3>
                <ul className="space-y-2.5">
                  {submittedOrder.items.map(({ dish, quantity }) => (
                    <li key={dish.id} className="flex items-center justify-between text-sm">
                      <span className="text-[#151615]">
                        {dish.name} <span className="text-[#5C5B57] tabular-nums">× {quantity}</span>
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatUZS(dish.price * quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-black/10 font-semibold text-base">
                  <span>Jami to‘lov</span>
                  <span className="tabular-nums">{formatUZS(submittedOrder.total)}</span>
                </div>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-xl bg-[#EFECE6] flex items-center justify-center text-[#5C5B57] mb-4">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <p className="font-display text-lg font-semibold text-[#151615] mb-1.5">
                Savatingiz hozircha bo‘sh
              </p>
              <p className="text-sm text-[#5C5B57] max-w-xs mb-6">
                Ochiq olovda pishirilgan steyklar, salatlar va desertlardan tanlang.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg bg-[#151615] text-white text-sm font-medium hover:bg-black transition-colors cursor-pointer"
              >
                Menyuga qaytish
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              {/* Free delivery progress */}
              <div className="p-4 rounded-xl bg-white border border-black/8">
                <p className="text-xs text-[#4A4945] mb-2">
                  {qualifiesFreeDelivery ? (
                    <span className="font-medium text-[#1B5E3A]">
                      Bepul yetkazib berish faollashdi
                    </span>
                  ) : (
                    <span>
                      Bepul yetkazib berish uchun yana{' '}
                      <strong className="text-[#151615] tabular-nums">
                        {formatUZS(remainingForFree)}
                      </strong>{' '}
                      qo‘shing
                    </span>
                  )}
                </p>
                <div className="w-full h-1.5 bg-[#EFECE6] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#8F1D24] transition-all duration-200"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-black/8">
                {items.map(({ dish, quantity }) => (
                  <li key={dish.id} className="py-4 flex gap-4">
                    {dish.image ? (
                      <DishImage
                        src={dish.image}
                        alt={dish.name}
                        title={dish.name}
                        className="w-20 h-20 rounded-lg object-cover shrink-0 bg-[#EFECE6]"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-lg bg-[#EFECE6] border border-black/8 shrink-0 flex items-center justify-center p-2 text-center">
                        <span className="font-display text-xs font-medium text-[#151615] leading-tight">
                          {dish.categoryLabel}
                        </span>
                      </div>
                    )}

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-[#151615] leading-snug">
                            {dish.name}
                          </h3>
                          <p className="text-xs text-[#5C5B57] mt-0.5 tabular-nums">
                            {dish.weight} · {formatUZS(dish.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(dish.id)}
                          aria-label={`${dish.name} ni olib tashlash`}
                          className="p-1.5 text-[#5C5B57] hover:text-[#8F1D24] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-black/15 rounded-lg bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(dish.id, -1)}
                            aria-label="Kamaytirish"
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#EFECE6] rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(dish.id, 1)}
                            aria-label="Oshirish"
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#EFECE6] rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#151615] tabular-nums">
                          {formatUZS(dish.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              {errorMessage && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-[#8F1D24]/10 border border-[#8F1D24]/25 text-xs font-medium text-[#8F1D24]"
                >
                  {errorMessage}
                </div>
              )}

              <div>
                <label htmlFor="order-name" className="block text-xs font-medium text-[#151615] mb-1.5">
                  Ismingiz
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Masalan, Jasur Alimov"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/15 text-sm text-[#151615] focus:outline-none focus:border-[#8F1D24]"
                />
              </div>

              <div>
                <label htmlFor="order-phone" className="block text-xs font-medium text-[#151615] mb-1.5">
                  Telefon raqamingiz
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/15 text-sm text-[#151615] tabular-nums focus:outline-none focus:border-[#8F1D24]"
                />
              </div>

              <div>
                <label htmlFor="order-address" className="block text-xs font-medium text-[#151615] mb-1.5">
                  Yetkazib berish manzili (Toshkent)
                </label>
                <input
                  id="order-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ko‘cha, uy, xonadon yoki mo‘ljal"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/15 text-sm text-[#151615] focus:outline-none focus:border-[#8F1D24]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#151615] mb-1.5">
                  To‘lov usuli (Yetkazilganda)
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('karta')}
                    className={`px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      paymentMethod === 'karta'
                        ? 'bg-[#151615] text-white border-[#151615]'
                        : 'bg-white text-[#151615] border-black/15 hover:border-black/35'
                    }`}
                  >
                    Karta / Terminal
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('naqd')}
                    className={`px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      paymentMethod === 'naqd'
                        ? 'bg-[#151615] text-white border-[#151615]'
                        : 'bg-white text-[#151615] border-black/15 hover:border-black/35'
                    }`}
                  >
                    Naqd pul
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="order-note" className="block text-xs font-medium text-[#151615] mb-1.5">
                  Oshpaz yoki kuryer uchun izoh (ixtiyoriy)
                </label>
                <textarea
                  id="order-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Masalan, steyk yaxshi pishgan bo‘lsin, eshik qo‘ng‘irog‘ini chaling"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/15 text-sm text-[#151615] focus:outline-none focus:border-[#8F1D24]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {step === 'confirmed' && submittedOrder ? (
          <div className="p-6 border-t border-black/10 bg-white">
            <button
              type="button"
              onClick={handleResetAfterConfirm}
              className="w-full py-3 rounded-lg bg-[#151615] text-white text-sm font-medium hover:bg-black transition-colors cursor-pointer"
            >
              Yopish va menyuga qaytish
            </button>
          </div>
        ) : items.length > 0 ? (
          <div className="p-6 border-t border-black/10 bg-white space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5C5B57]">
                <span>Taomlar qiymati</span>
                <span className="tabular-nums">{formatUZS(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5C5B57]">
                <span>Yetkazib berish</span>
                <span className="tabular-nums">
                  {deliveryCost === 0 ? 'Bepul' : formatUZS(deliveryCost)}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#151615] pt-2 border-t border-black/8">
                <span>Jami</span>
                <span className="tabular-nums">{formatUZS(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 rounded-lg bg-[#8F1D24] text-white text-sm font-medium hover:bg-[#75161C] active:scale-[0.99] transition-all cursor-pointer"
              >
                Buyurtmani rasmiylashtirish
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-3 rounded-lg border border-black/15 text-sm font-medium text-[#151615] hover:bg-[#EFECE6] transition-colors cursor-pointer"
                >
                  Orqaga
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3 rounded-lg bg-[#8F1D24] text-white text-sm font-medium hover:bg-[#75161C] active:scale-[0.99] transition-all cursor-pointer"
                >
                  Buyurtmani tasdiqlash
                </button>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
