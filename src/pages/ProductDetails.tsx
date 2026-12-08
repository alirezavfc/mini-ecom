import { useParams, useNavigate } from "react-router-dom";
import NotFound from "./NotFound";
import { products } from "../data";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((product) => product.id === Number(id));
  const { addToCart } = useCart();
  const navigate = useNavigate();
  if (!product) {
    return <NotFound />; // or:   return <Navigate to="*" />;
  }
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="my-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-stone-100"
      >
        بازگشت به صفحه ی قبلی
      </button>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {product.brand} {product.name}
          </h1>
          <img
            src={product.image}
            alt={product.name}
            className="h-64 w-full rounded-2xl bg-stone-50 object-contain p-4 sm:h-80"
          />
          <p className="mb-3 text-xl font-semibold text-slate-800">
            قیمت: {formatPrice(product.price)}
          </p>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="w-full rounded-xl bg-teal-800 px-4 py-3 font-medium text-white transition-colors hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"
          >
            افزودن به سبد خرید
          </button>
        </div>

        <div className="my-auto rounded-3xl border border-stone-200 bg-white p-5 sm:p-7">
          <h2 className="my-auto text-xl font-semibold text-slate-900">
            مشخصات محصول
          </h2>

          <div className="divide-y">
            <p className="flex justify-between gap-4 py-3 text-sm sm:text-base">
              <span className="text-slate-500">برند سازنده</span>
              <span className="font-medium">{product.brand}</span>
            </p>

            <p className="flex justify-between gap-4 py-3 text-sm sm:text-base">
              <span className="text-slate-500">دسته‌بندی کالا</span>
              <span className="font-medium">{product.category}</span>
            </p>

            <p className="flex justify-between gap-4 py-3 text-sm sm:text-base">
              <span className="text-slate-500">سایز صفحه نمایش (اینچ)</span>
              <span className="font-medium">{product.screenSize}</span>
            </p>

            <p className="flex justify-between gap-4 py-3 text-sm sm:text-base">
              <span className="text-slate-500">سیستم‌عامل</span>
              <span className="font-medium">{product.os}</span>
            </p>

            <p className="flex justify-between gap-4 py-3 text-sm sm:text-base">
              <span className="text-slate-500">سال ساخت</span>
              <span className="font-medium">{product.year}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
