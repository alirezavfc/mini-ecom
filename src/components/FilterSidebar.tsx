export interface FilterSidebarProps {
  setCategory: (category: string) => void;
  setBrand: (brand: string) => void;
  setSort: (sort: string) => void;
  clearFilters: () => void;
  category: string;
  brand: string;
  sort: string;
}

function FilterSidebar({
  setCategory,
  setBrand,
  setSort,
  clearFilters,
  category,
  brand,
  sort,
}: FilterSidebarProps) {
  const optionClass =
    "flex cursor-pointer items-center gap-2 rounded-lg py-1 text-sm text-slate-600 transition-colors hover:text-teal-800";

  return (
    <aside className="flex w-full flex-col gap-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm md:sticky md:top-24 md:mx-0 md:w-64 md:gap-7 md:p-7">
      <div className="flex flex-col gap-1">
        <p className="mb-2 font-semibold text-slate-800">دسته‌بندی کالاها:</p>
        <label className={optionClass}>
          <input
            type="radio"
            name="category"
            value="mobile"
            onChange={() => setCategory("mobile")}
            checked={category === "mobile"}
          />
          موبایل
        </label>
        <label className={optionClass}>
          <input
            type="radio"
            name="category"
            value="laptop"
            onChange={() => setCategory("laptop")}
            checked={category === "laptop"}
          />
          لپ تاپ
        </label>
        <label className={optionClass}>
          <input
            type="radio"
            name="category"
            value="tablet"
            onChange={() => setCategory("tablet")}
            checked={category === "tablet"}
          />
          تبلت
        </label>
      </div>

      <div className="flex flex-col gap-1">
        <p className="mb-2 font-semibold text-slate-800">برند:</p>
        {["Apple", "HTC", "Lenovo", "Nokia", "Samsung", "Sony"].map(
          (brandName) => (
            <label className={optionClass} key={brandName}>
              <input
                type="radio"
                name="brand"
                value={brandName}
                onChange={(event) => setBrand(event.target.value)}
                checked={brand === brandName}
              />
              {brandName}
            </label>
          ),
        )}
      </div>

      <div className="flex flex-col gap-1">
        <p className="mb-2 font-semibold text-slate-800">
          مرتب‌سازی براساس قیمت:
        </p>
        <label className={optionClass}>
          <input
            type="radio"
            name="price"
            value="ascending"
            onChange={(event) => setSort(event.target.value)}
            checked={sort === "ascending"}
          />
          ارزان‌ترین
        </label>
        <label className={optionClass}>
          <input
            type="radio"
            name="price"
            value="descending"
            onChange={(event) => setSort(event.target.value)}
            checked={sort === "descending"}
          />
          گرانترین
        </label>
      </div>

      <button
        className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-stone-400 hover:bg-stone-50"
        onClick={clearFilters}
      >
        پاک کردن فیلترها
      </button>
    </aside>
  );
}

export default FilterSidebar;
