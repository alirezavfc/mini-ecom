import type { Product } from "../types/index";
import { formatPrice } from "../utils/formatPrice";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md sm:p-5">
      <Link to={`/product/${product.id}`}>
        <img
          loading="lazy"
          className="h-44 w-full rounded-xl bg-stone-50 object-contain p-3 transition-transform duration-200 group-hover:scale-[1.02] sm:h-48"
          src={product.image}
          alt={product.name}
        />
        <p className="mb-3 mt-4 text-base font-semibold leading-6 text-slate-800 transition-colors group-hover:text-teal-800">
          {product.name}
        </p>
      </Link>
      <p className="mb-4 text-sm font-medium text-slate-500">
        {formatPrice(product.price)}
      </p>
      <button
        className="mt-auto w-full rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"
        onClick={onAddToCart}
      >
        افزودن به سبد خرید
      </button>
    </article>
  );
}

export default ProductCard;
