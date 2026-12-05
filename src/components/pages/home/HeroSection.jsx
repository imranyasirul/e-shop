import { useNavigate } from 'react-router-dom'
import PlaceholderBox from '../../common/PlaceholderBox.jsx'
import SectionWrapper from '../../common/SectionWrapper.jsx'

export default function HeroSection() {
  const navigate = useNavigate()
  return (
    <SectionWrapper as="main" padding="pt-6 pb-8" className="bg-white">
        <PlaceholderBox as="section" ariaHidden={false} className="flex min-h-[360px] items-center rounded-[16px] px-6 py-12 sm:px-12 md:min-h-[460px] lg:h-[540px] lg:px-20">
          <div className="flex max-w-[520px] flex-col items-start">
            <h1 className="max-w-[460px] text-[28px] leading-[1.15] font-bold font-heading text-dark sm:text-[38px] lg:text-[48px]">
              Your One-Stop Electronic Market
            </h1>
            <p className="mt-4 mb-8 max-w-[420px] text-[16px] leading-[1.6] text-body-muted">
              Welcome to e-shop, a place where you can buy everything about electronics. Sale every day!
            </p>
            <button type="button" onClick={() => navigate('/products')} className="rounded-[8px] bg-primary px-8 py-3.5 text-[14px] font-semibold text-white hover:bg-primary-hover">
              Shop Now
            </button>
          </div>
        </PlaceholderBox>
    </SectionWrapper>
  )
}
