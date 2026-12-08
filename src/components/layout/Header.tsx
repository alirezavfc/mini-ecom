import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";
import Navbar from "./Navbar";
import FilterSidebar, { type FilterSidebarProps } from "../FilterSidebar";
import { useCart } from "../../hooks/useCart";
import { useSearch } from "../../hooks/useSearch";

function Header({ filters }: { filters: FilterSidebarProps }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const { cart } = useCart();
  const { search, setSearch } = useSearch();
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/95 text-slate-800 shadow-sm backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-4 px-4 py-3 sm:px-6 md:grid-cols-[auto_minmax(15rem,1fr)_auto] md:gap-x-8 md:py-4">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="font-betania text-2xl font-bold tracking-tight text-slate-900"
          >
            ShittyKala
          </Link>
          <div className="hidden md:block">
            <Navbar />
          </div>
        </div>

        <label className="relative col-span-2 block md:col-span-1 md:col-start-2 md:row-start-1">
          <span className="sr-only">جستجو در کالاها</span>
          <input
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/10"
            placeholder="جستجو در محصولات..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <div className="flex items-center justify-self-end gap-2 md:col-start-3 md:row-start-1 md:gap-3">
          <Link
            to="/cart"
            className="relative inline-flex h-10 items-center gap-2 rounded-xl border border-stone-200 px-3 text-sm font-medium text-slate-700 transition hover:border-stone-300 hover:bg-stone-50"
            aria-label={`سبد خرید، ${totalItems} کالا`}
          >
            <ShoppingBag size={18} strokeWidth={1.8} />
            <span className="hidden sm:inline">سبد خرید</span>
            <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-teal-800 px-1.5 py-0.5 text-xs font-semibold text-white">
              {totalItems}
            </span>
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 text-slate-700 transition hover:bg-stone-50 md:hidden"
            aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="col-span-2 max-h-[70vh] overflow-y-auto border-t border-stone-200 pt-4 md:hidden">
            <div className="mb-4 rounded-xl bg-stone-50 px-4 py-3">
              <Navbar onNavigate={() => setMobileMenuOpen(false)} />
            </div>
            {isHomePage && <FilterSidebar {...filters} />}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
