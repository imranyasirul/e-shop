import { useNavigate } from 'react-router-dom'
import SectionWrapper from '../../common/SectionWrapper.jsx'

export default function PromoBanners() {
  const navigate = useNavigate()
  return (
    <SectionWrapper className="bg-white" padding="pt-4 pb-14" containerClassName="grid w-full grid-cols-1 items-stretch gap-6 xl:grid-cols-2">
        <article className="flex min-h-[300px] w-full flex-col items-start justify-center surface-card p-7 sm:min-h-[340px] sm:p-10 xl:py-12 min-[1320px]:w-[755px] min-[1320px]:px-14">
          <h2 className="max-w-[260px] text-[32px] leading-[1.2] font-bold text-dark font-heading">
            Free Shipping Everywhere!
          </h2>
          <p className="mt-3 mb-7 max-w-[270px] text-[14px] leading-[1.6] text-muted">
            Special for orders over $500.00 worldwide. Available throughout May &amp; June 2023.
          </p>
          <button type="button" onClick={() => navigate('/products')} className="rounded-[8px] bg-primary px-7 py-3 text-[14px] font-semibold text-white hover:bg-primary-hover">
            Shop Now
          </button>
        </article>

        <article className="flex min-h-[300px] w-full flex-col items-start justify-center surface-card p-7 sm:min-h-[340px] sm:p-10 xl:py-12 min-[1320px]:w-[505px] min-[1320px]:px-14">
          <h2 className="max-w-[240px] text-[32px] leading-[1.2] font-bold text-dark font-heading">
            Black Friday Clearance
          </h2>
          <p className="mt-3 mb-7 text-[14px] leading-[1.6] text-muted">
            Up to 80% promo for all products!
          </p>
          <button type="button" onClick={() => navigate('/products?filter=sale')} className="rounded-[8px] bg-primary px-7 py-3 text-[14px] font-semibold text-white hover:bg-primary-hover">
            Shop Now
          </button>
        </article>
    </SectionWrapper>
  )
}
