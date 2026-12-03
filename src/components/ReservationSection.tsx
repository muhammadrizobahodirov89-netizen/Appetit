import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';

const TIME_SLOTS = ['12:30', '14:00', '18:30', '20:00', '21:30'];
const GUEST_OPTIONS = [2, 4, 6, 8];
const ZONE_OPTIONS = ['Asosiy zal', 'Ochiq terassa', 'Oshxona peshtaxtasi'];

interface BookingConfirmation {
  code: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  zone: string;
}

export function ReservationSection() {
  const todayStr = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [date, setDate] = useState(todayStr);
  const [selectedTime, setSelectedTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [zone, setZone] = useState(ZONE_OPTIONS[0]);
  const [formError, setFormError] = useState('');
  const [booking, setBooking] = useState<BookingConfirmation | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 9 || !date) {
      setFormError('Iltimos, ismingiz, telefon raqamingiz va tashrif sanasini kiriting.');
      return;
    }
    setFormError('');
    setBooking({
      code: `BR-${Math.floor(200 + Math.random() * 790)}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time: selectedTime,
      guests,
      zone,
    });
  };

  return (
    <section id="bron" className="py-20 sm:py-24 border-t border-black/10 bg-[#F8F7F4]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left column: Restaurant Details */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-xs font-medium text-[#8F1D24] mb-3">Stol band qilish</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#151615] text-balance leading-tight">
              Kechki ovqat uchun stolingizni oldindan band qiling
            </h2>
            <p className="mt-4 text-base text-[#4A4945] leading-relaxed">
              Issiq non, ochiq olov tafti va sokin suhbatlar uchun qulay joyni bir necha soniyada tanlang. 6 kishidan ortiq mehmonlar uchun shaxsiy zal mavjud.
            </p>
          </div>

          <div className="space-y-5 pt-4 border-t border-black/10 text-sm">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-4 h-4 text-[#8F1D24] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-[#151615]">Manzil</p>
                <p className="text-[#4A4945]">Tarasa Shevchenko ko‘chasi, 24, Toshkent</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Clock className="w-4 h-4 text-[#8F1D24] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-[#151615]">Ish vaqti</p>
                <p className="text-[#4A4945] tabular-nums">Dushanba – Yakshanba: 09:00 – 23:30</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Phone className="w-4 h-4 text-[#8F1D24] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-[#151615]">Aloqa markazi</p>
                <p className="text-[#4A4945] tabular-nums">+998 71 200 45 80</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Reservation Form or Receipt */}
        <div className="lg:col-span-7 bg-white border border-black/10 rounded-xl p-6 sm:p-8">
          {booking ? (
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-[#1B5E3A]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span className="text-sm font-semibold">
                  Bron #{booking.code} muvaffaqiyatli tasdiqlandi
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#151615]">
                Sizni kutib qolamiz, {booking.name}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-black/10 text-sm">
                <div>
                  <p className="text-xs text-[#5C5B57] mb-1">Sana</p>
                  <p className="font-semibold text-[#151615] tabular-nums">{booking.date}</p>
                </div>
                <div>
                  <p className="text-xs text-[#5C5B57] mb-1">Vaqt</p>
                  <p className="font-semibold text-[#151615] tabular-nums">{booking.time}</p>
                </div>
                <div>
                  <p className="text-xs text-[#5C5B57] mb-1">Mehmonlar</p>
                  <p className="font-semibold text-[#151615] tabular-nums">{booking.guests} kishi</p>
                </div>
                <div>
                  <p className="text-xs text-[#5C5B57] mb-1">Hudud</p>
                  <p className="font-semibold text-[#151615]">{booking.zone}</p>
                </div>
              </div>
              <p className="text-sm text-[#4A4945]">
                Tasdiq xabari <span className="font-medium text-[#151615] tabular-nums">{booking.phone}</span> raqamiga yuborildi. Stol 15 daqiqa davomida band saqlanadi.
              </p>
              <button
                type="button"
                onClick={() => setBooking(null)}
                className="px-5 py-2.5 rounded-lg border border-black/15 text-sm font-medium text-[#151615] hover:bg-[#EFECE6] transition-colors cursor-pointer"
              >
                Yana stol bron qilish
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {formError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-[#8F1D24]/10 border border-[#8F1D24]/25 text-xs font-medium text-[#8F1D24]"
                >
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="res-name" className="block text-xs font-medium text-[#151615] mb-1.5">
                    Ismingiz
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ism va familiya"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F4] border border-black/12 text-sm text-[#151615] focus:outline-none focus:border-[#8F1D24]"
                  />
                </div>
                <div>
                  <label htmlFor="res-phone" className="block text-xs font-medium text-[#151615] mb-1.5">
                    Telefon raqam
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F4] border border-black/12 text-sm text-[#151615] tabular-nums focus:outline-none focus:border-[#8F1D24]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="res-date" className="block text-xs font-medium text-[#151615] mb-1.5">
                    Tashrif sanasi
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    min={todayStr}
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F4] border border-black/12 text-sm text-[#151615] tabular-nums focus:outline-none focus:border-[#8F1D24]"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#151615] mb-1.5">
                    Mehmonlar soni
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {GUEST_OPTIONS.map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setGuests(count)}
                        className={`py-2.5 rounded-lg text-sm font-medium border tabular-nums transition-colors cursor-pointer ${
                          guests === count
                            ? 'bg-[#151615] text-white border-[#151615]'
                            : 'bg-[#F8F7F4] text-[#151615] border-black/12 hover:border-black/30'
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#151615] mb-1.5">
                  Qulay vaqtni tanlang
                </span>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border tabular-nums whitespace-nowrap transition-colors cursor-pointer ${
                        selectedTime === slot
                          ? 'bg-[#8F1D24] text-white border-[#8F1D24]'
                          : 'bg-[#F8F7F4] text-[#151615] border-black/12 hover:border-black/30'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#151615] mb-1.5">
                  Zal hududi
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {ZONE_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setZone(option)}
                      className={`px-3.5 py-2.5 rounded-lg text-sm font-medium border whitespace-nowrap transition-colors cursor-pointer ${
                        zone === option
                          ? 'bg-[#151615] text-white border-[#151615]'
                          : 'bg-[#F8F7F4] text-[#151615] border-black/12 hover:border-black/30'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-[#8F1D24] text-white text-sm font-medium hover:bg-[#75161C] active:scale-[0.99] transition-all cursor-pointer"
              >
                Stolni band qilish
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
