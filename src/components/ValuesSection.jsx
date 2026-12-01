import { Headphones, RotateCcw, ShieldCheck, Truck } from 'lucide-react'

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
    <section className="bg-[#FFFFFF] py-10">
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-6 px-4">
        {values.map(({ icon: Icon, title, subtitle }) => (
          <div key={title} className="flex w-[300px] items-center gap-4">
            <Icon size={36} color="#303030" strokeWidth={1.7} />
            <div className="flex flex-col">
              <h3 className="text-[14px] font-bold text-[#303030]">{title}</h3>
              <p className="mt-1 text-[13px] text-[#6B7280]">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
