import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-black/10">
      <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-[#151615] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8F1D24]"
        >
          Appetit
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Asosiy navigatsiya" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4945]">
          <a
            href="#maxsus"
            className="whitespace-nowrap shrink-0 hover:text-[#151615] hover:underline underline-offset-8 decoration-[#8F1D24] transition-colors duration-150"
          >
            Maxsus taomlar
          </a>
          <a
            href="#menyu"
            className="whitespace-nowrap shrink-0 hover:text-[#151615] hover:underline underline-offset-8 decoration-[#8F1D24] transition-colors duration-150"
          >
            Menyu
          </a>
          <a
            href="#oshxona"
            className="whitespace-nowrap shrink-0 hover:text-[#151615] hover:underline underline-offset-8 decoration-[#8F1D24] transition-colors duration-150"
          >
            Oshxona
          </a>
          <a
            href="#bron"
            className="whitespace-nowrap shrink-0 hover:text-[#151615] hover:underline underline-offset-8 decoration-[#8F1D24] transition-colors duration-150"
          >
            Stol bron
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg bg-[#8F1D24] text-white text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#75161C] active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8F1D24]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>Savat</span>
            {cartCount > 0 && (
              <span className="tabular-nums font-semibold pl-1 border-l border-white/25">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
