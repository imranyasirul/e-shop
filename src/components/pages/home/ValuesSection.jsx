import { Headphones, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import SectionWrapper from '../../common/SectionWrapper.jsx'

const values = [
  {
    icon: Headphones,
    title: 'Responsive',
    subtitle: 'Customer service available 24/7',
  },
  {
    icon: ShieldCheck,
    title: 'Secure',
    subtitle: 'Certified marketplace since 2017',
  },
  {
    icon: Truck,
    title: 'Shipping',
    subtitle: 'Free, fast, and reliable worldwide',
  },
  {
    icon: RotateCcw,
    title: 'Transparent',
    subtitle: 'Hassle-free return policy',
  },
]

export default function ValuesSection() {
  return (
    <SectionWrapper className="bg-white" padding="py-10" containerClassName="grid w-full grid-cols-1 items-center gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ icon: Icon, title, subtitle }) => (
          <div key={title} className="flex w-full items-center gap-4">
            <Icon size={36}  strokeWidth={1.7} className="text-dark"/>
            <div className="flex flex-col">
              <h3 className="text-[14px] font-bold text-dark">{title}</h3>
              <p className="mt-1 text-[13px] text-muted">{subtitle}</p>
            </div>
          </div>
        ))}
    </SectionWrapper>
  )
}
