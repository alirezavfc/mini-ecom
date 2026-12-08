import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

function Cart() {
  const { cart, addToCart, removeFromCart, getTotalCartPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">سبد خرید شما خالی است</h1>
        <p className="text-slate-500">
          هنوز محصولی به سبد خرید اضافه نکرده‌اید.
        </p>

        <Link
          to="/"
          className="rounded-xl bg-teal-800 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-900"
        >
          بازگشت به فروشگاه
        </Link>
      </div>
    );
  }

  const totalItems = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const totalPrice = getTotalCartPrice();

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 md:grid-cols-3 md:gap-8 md:py-10">
      {/* Cart Products */}
      <div className="space-y-4 md:col-span-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">سبد خرید</h1>

        {cart.map((item) => (
          <div
            key={item.product.id}
            className="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5"
          >
            {/* Product Image */}
            <div className="flex justify-center sm:w-40 sm:shrink-0">
              <img
                src={item.product.image}
                alt={item.product.name}
                className="h-32 w-32 object-contain"
              />
            </div>

            {/* Product Info */}
            <div className="flex min-w-0 flex-1 flex-col gap-3">
                <h2 className="text-lg font-semibold text-slate-900">{item.product.name}</h2>

              <p className="text-base font-semibold text-teal-800">
                {item.product.price}
              </p>

              {/* Quantity */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-xl font-medium text-slate-700 transition-colors hover:bg-stone-100"
                >
                  −
                </button>

                <span className="min-w-8 text-center text-lg font-semibold">
                  {item.quantity}
                </span>

                <button
                  onClick={() => addToCart(item.product)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-800 text-xl font-medium text-white transition-colors hover:bg-teal-900"
                >
                  +
                </button>
              </div>
            </div>

            {/* Product Total */}
            <p className="font-semibold text-slate-700 sm:self-start">
              {item.product.price * item.quantity}
            </p>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="h-fit rounded-2xl border border-stone-200 bg-white p-5 shadow-sm md:sticky md:top-24 md:p-6">
        <h2 className="mb-6 text-xl font-semibold text-slate-900">خلاصه سفارش</h2>

        <div className="space-y-4">
          <div className="flex justify-between">
            <span>تعداد کالا</span>
            <span className="font-semibold">{totalItems}</span>
          </div>

          <div className="flex justify-between border-t border-stone-200 pt-4">
            <span>مجموع قیمت</span>
            <span className="font-bold">{totalPrice}</span>
          </div>
        </div>

        <Link
          to="/"
          className="mt-6 block w-full rounded-xl bg-teal-800 px-4 py-3 text-center font-medium text-white transition-colors hover:bg-teal-900"
        >
          ثبت سفارش
        </Link>
      </div>
    </div>
  );
}

export default Cart;
