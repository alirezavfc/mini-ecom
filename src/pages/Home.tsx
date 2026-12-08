import { products } from "../data";
import ProductGrid from "../components/ProductGrid";
import FilterSidebar from "../components/FilterSidebar";
import { useOutletContext } from "react-router-dom";
import type { FilterSidebarProps } from "../components/FilterSidebar";

function Home() {
  const filters = useOutletContext<FilterSidebarProps>();

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:gap-8 md:py-10">
      <div className="hidden md:block">
        <FilterSidebar {...filters} />
      </div>
      <section className="min-w-0 flex-1">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal-800">
              مجموعه شیتی‌کالا
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              منتخب کالاها
            </h1>
          </div>
        </div>
        <ProductGrid
          products={products}
          category={filters.category}
          brand={filters.brand}
          sort={filters.sort}
        />
      </section>
    </div>
  );
}

export default Home;
