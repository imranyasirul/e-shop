import { useNavigate } from 'react-router-dom'

export default function PromoBanners() {
  const navigate = useNavigate()
  return (
    <section className="bg-[#FFFFFF] pt-4 pb-14">
      <div className="mx-auto flex w-full max-w-[1320px] items-stretch justify-between gap-6 px-4">
        <article className="flex min-h-[340px] w-[755px] flex-col items-start justify-center rounded-[16px] bg-[#F3F4F6] px-14 py-12">
          <h2 className="max-w-[260px] text-[32px] leading-[1.2] font-bold text-[#303030] font-['Montserrat']">
            Free Shipping Everywhere!
          </h2>
          <p className="mt-3 mb-7 max-w-[270px] text-[14px] leading-[1.6] text-[#6B7280]">
            Special for orders over $500.00 worldwide. Available throughout May &amp; June 2023.
          </p>
          <button type="button" onClick={() => navigate('/products')} className="rounded-[8px] bg-[#FF624C] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#e8533e]">
            Shop Now
          </button>
        </article>

        <article className="flex min-h-[340px] w-[505px] flex-col items-start justify-center rounded-[16px] bg-[#F3F4F6] px-14 py-12">
          <h2 className="max-w-[240px] text-[32px] leading-[1.2] font-bold text-[#303030] font-['Montserrat']">
            Black Friday Clearance
          </h2>
          <p className="mt-3 mb-7 text-[14px] leading-[1.6] text-[#6B7280]">
            Up to 80% promo for all products!
          </p>
          <button type="button" onClick={() => navigate('/products?filter=sale')} className="rounded-[8px] bg-[#FF624C] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#e8533e]">
            Shop Now
          </button>
        </article>
      </div>
    </section>
  )
}
