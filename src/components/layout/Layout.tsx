import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import { SearchProvider } from "../../context/SearchProvider";
import { useState } from "react";
import type { FilterSidebarProps } from "../FilterSidebar";

function Layout() {
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [sort, setSort] = useState("");

  const clearFilters = () => {
    setCategory("");
    setBrand("");
    setSort("");
  };

  const filters: FilterSidebarProps = {
    category,
    brand,
    sort,
    setCategory,
    setBrand,
    setSort,
    clearFilters,
  };

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-slate-800">
      <SearchProvider>
        <Header filters={filters} />
        <main className="flex-1">
          <Outlet context={filters} />
        </main>
      </SearchProvider>
      <Footer />
    </div>
  );
}

export default Layout;
