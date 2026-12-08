function Footer() {
  return (
    <footer className="mt-10 border-t border-stone-200 bg-white px-4 py-8 text-slate-600 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm sm:flex-row sm:items-start sm:justify-between">
        <p className="max-w-2xl leading-7">
          شیتی کالا یک فروشگاه اینترنتی است که در آن می‌توانید انواع محصولات را با
          بیشترین قیمت و کمترین کیفیت خریداری کنید. هدف ما ارائه یک تجربه‌ی خرید
          آنلاین سخت و غیر مطمئن برای مشتریان عزیز است.
        </p>
        <address className="shrink-0 not-italic leading-7">
          ارتباط با ما: <br />
          <a
            className="font-medium text-teal-800 transition-colors hover:text-teal-950"
            href="mailto:alirezavfc@proton.me"
          >
            alirezavfc@proton.me
          </a>
        </address>
      </div>
    </footer>
  );
}

export default Footer;
