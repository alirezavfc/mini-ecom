import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 dir="ltr" className="text-3xl font-semibold tracking-tight text-slate-900">
        Oops! Error 404!
      </h1>

      <p className="text-slate-500">صفحه‌ی مورد نظر یافت نشد!</p>

      <Link
        to="/"
        className="rounded-xl bg-teal-800 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-900"
      >
        بازگشت به فروشگاه
      </Link>
    </div>
  );
}

export default NotFound;
