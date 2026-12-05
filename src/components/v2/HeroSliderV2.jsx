import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const slides = [
  {
    title: 'Elevate Your Tech Gadget Game',
    subtitle: 'Shop the latest technology available here in e-shop. Sale & discount offers everyday.',
    action: '/products',
  },
  {
    title: 'Discover Your Next Favorite Device',
    subtitle: 'Explore smart electronics selected for work, play, and everything in between.',
    action: '/products?filter=new',
  },
  {
    title: 'Find Great Deals on Great Tech',
    subtitle: 'Shop limited-time offers across audio, laptops, cameras, and more.',
    action: '/products?filter=sale',
  },
]

export default function HeroSliderV2() {
  const navigate = useNavigate()
  const [activeSlide, setActiveSlide] = useState(0)
  const slide = slides[activeSlide]
  const changeSlide = (direction) => setActiveSlide((current) => (current + direction + slides.length) % slides.length)

  return (
    <section className="relative flex min-h-[520px] items-center bg-surface-cool">
      <div className="relative mx-auto flex w-full max-w-[1320px] items-center px-4">
        <button type="button" onClick={() => changeSlide(-1)} aria-label="Previous slide" className="mr-14 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-dark shadow-sm transition hover:bg-primary hover:text-white">
          <ChevronLeft size={18}/>
        </button>
        <div key={activeSlide} className="flex max-w-[460px] flex-col items-start animate-[fadeIn_350ms_ease-in-out]">
          <h1 className="font-heading text-[46px] leading-[1.15] font-bold text-dark">{slide.title}</h1>
          <p className="mt-4 mb-8 max-w-[360px] font-body text-[15px] leading-[1.6] text-muted">{slide.subtitle}</p>
          <button type="button" onClick={() => navigate(slide.action)} className="cursor-pointer rounded-[8px] bg-primary px-8 py-3.5 font-body text-[14px] font-semibold text-white hover:bg-primary-hover">
            Shop Now
          </button>
        </div>
        <button type="button" onClick={() => changeSlide(1)} aria-label="Next slide" className="ml-auto flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-dark shadow-sm transition hover:bg-primary hover:text-white">
          <ChevronRight size={18}/>
        </button>
      </div>
    </section>
  )
}
