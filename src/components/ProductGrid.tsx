import type { Product } from "../types/index";
import ProductCard from "./ProductCard";
import { useCart } from "../hooks/useCart";
import { useSearch } from "../hooks/useSearch";

interface ProductGridProps {
  products: Product[];
  category: string;
  brand: string;
  sort: string;
}

function ProductGrid({ products, category, brand, sort }: ProductGridProps) {
  const { addToCart } = useCart();
  const { search } = useSearch();

  const filteredProducts = products.filter(
    (product) =>
      (category === "" || product.category === category) &&
      (brand === "" || product.brand === brand),
  );

  const searchedProduct = filteredProducts.filter(
    (product) =>
      product.brand.toLowerCase().includes(search.toLowerCase()) ||
      product.name.toLowerCase().includes(search.toLowerCase()),
  );

  const sortedProducts = [...searchedProduct];

  switch (sort) {
    case "ascending":
      sortedProducts.sort((a, b) => a.price - b.price);
      break;
    case "descending":
      sortedProducts.sort((a, b) => b.price - a.price);
      break;
  }
  return (
    <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {sortedProducts.length > 0 ? (
        sortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={() => addToCart(product)}
          />
        ))
      ) : (
        <p className="col-span-full rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center text-slate-500">
          کالایی با این مشخصات پیدا نشد.
        </p>
      )}
    </div>
  );
}

export default ProductGrid;
