import { useNavigate } from 'react-router-dom'

export default function HeroSection() {
  const navigate = useNavigate()
  return (
    <main className="bg-[#FFFFFF] pt-6 pb-8">
      <div className="mx-auto w-full max-w-[1320px] px-4">
        <section className="flex h-[540px] items-center rounded-[16px] bg-[#D9D9D9] px-20">
          <div className="flex max-w-[520px] flex-col items-start">
            <h1 className="max-w-[460px] text-[48px] leading-[1.15] font-bold font-['Montserrat'] text-[#303030]">
              Your One-Stop Electronic Market
            </h1>
            <p className="mt-4 mb-8 max-w-[420px] text-[16px] leading-[1.6] text-[#4B5563]">
              Welcome to e-shop, a place where you can buy everything about electronics. Sale every day!
            </p>
            <button type="button" onClick={() => navigate('/products')} className="rounded-[8px] bg-[#FF624C] px-8 py-3.5 text-[14px] font-semibold text-[#FFFFFF] hover:bg-[#e8533e]">
              Shop Now
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}
