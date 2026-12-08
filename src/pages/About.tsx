import { Link } from "react-router-dom";

function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="space-y-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="space-y-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-800">
            درباره‌ی ما
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">درباره‌ی این فروشگاه</h1>

          <p className="text-gray-500">
            یک فروشگاه اینترنتی برای چیزهایی که احتمالاً دیگر تولید نمی‌شوند.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">درباره‌ی پروژه</h2>

          <p className="leading-7 text-gray-600">
            شیتی‌کالا یک پروژه‌ی تمرینی با React، TypeScript و Tailwind CSS است.
            ایده‌اش ساده بود: یک فروشگاه کوچک بسازم و در طول ساختش چیزهایی را که
            یاد گرفته‌ام واقعاً استفاده کنم، نه اینکه فقط چند تا tutorial ببینم
            و فکر کنم یاد گرفته‌ام.
          </p>

          <p className="leading-7 text-gray-600">
            توی پروژه از React Context برای سبد خرید، React Router برای صفحات،
            TypeScript برای typeها و Tailwind برای ظاهر سایت استفاده کردم.
            جستجو، فیلتر، مرتب‌سازی، صفحه‌ی محصول و سبد خرید هم جزو همین پروژه
            هستند.
          </p>

          <p className="leading-7 text-gray-600">
            البته ساختنش همیشه هم تمیز و مرتب پیش نرفت. بعضی چیزها را چند بار
            عوض کردم و بعضی جاها تازه بعد از تمام شدن یک بخش فهمیدم که می‌شد از
            اول بهتر طراحی‌اش کرد. فکر کنم همین قسمت برای من از خودِ کدنویسی
            مفیدتر بود.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">یکی از اشتباهات من</h2>

          <p className="leading-7 text-gray-600">
            مثلاً دکمه‌ی «بازگشت به فروشگاه» را از اول به صورت یک کامپوننت
            reusable نساختم و هر بار جداگانه داخل صفحات نوشتم. آن موقع مسئله‌ی
            بزرگی به نظر نمی‌رسید، ولی بعداً فهمیدم اگر بخواهم ظاهرش را تغییر
            بدهم، باید چند جای مختلف پروژه را پیدا کنم و تغییر بدهم.
          </p>

          <p className="leading-7 text-gray-600">
            از آن اشتباه‌های کوچکی بود که موقع ساختن پروژه خیلی راحت از کنارش رد
            می‌شوی، ولی بعداً برمی‌گردد و یقه‌ات را می‌گیرد.
          </p>

          <blockquote dir="ltr" className="border-l-2 border-teal-700 pl-4 font-medium italic text-slate-500">
            Sometimes my genius is almost frightening.
          </blockquote>
        </div>

        <div className="text-center">
          <Link
            to="/"
            className="inline-block rounded-xl bg-teal-800 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-900"
          >
            بازگشت به فروشگاه
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;
