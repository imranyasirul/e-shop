import { Link } from 'react-router-dom'

const buttonClass = 'cursor-pointer rounded-[8px] bg-primary font-body font-semibold text-white hover:bg-primary-hover'

export default function AsymmetricPromoBanners() {
  return (
    <section className="bg-white pb-14">
      <div className="mx-auto flex max-w-[1320px] items-stretch justify-between gap-6 px-4">
        <article className="flex min-h-[540px] w-[755px] flex-col items-start justify-start surface-card px-14 pt-24 pb-16">
          <h2 className="mb-3 font-heading text-[32px] font-bold text-dark">Free Shipping</h2>
          <p className="mb-7 max-w-[270px] font-body text-[14px] leading-[1.6] text-muted">Special for orders over $500.00 worldwide. Available throughout May &amp; June 2023.</p>
          <Link to="/products" className={`${buttonClass} px-7 py-3 text-[14px]`}>Shop Now</Link>
        </article>
        <div className="flex w-[505px] flex-col justify-between gap-6">
          <article className="flex h-[258px] w-full flex-col items-start justify-center surface-card px-12 py-10">
            <h2 className="max-w-[230px] font-heading text-[30px] leading-[1.2] font-bold text-dark">Black Friday Clearance</h2>
            <p className="mt-2.5 mb-6 font-body text-[14px] text-muted">Up to 80% off.</p>
            <Link to="/products?filter=sale" className={`${buttonClass} px-7 py-2.5 text-[13px]`}>Shop Now</Link>
          </article>
          <article className="flex h-[258px] w-full flex-col items-start justify-center surface-card px-12 py-10">
            <h2 className="max-w-[250px] font-heading text-[30px] leading-[1.2] font-bold text-dark">First Purchase 20% Discount</h2>
            <p className="mt-2.5 mb-6 font-body text-[14px] text-muted">Use FIRSTPAY code.</p>
            <Link to="/products?filter=new" className={`${buttonClass} px-7 py-2.5 text-[13px]`}>Shop Now</Link>
          </article>
        </div>
      </div>
    </section>
  )
}
