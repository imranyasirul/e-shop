import { useState } from 'react'
import { X } from 'lucide-react'

const posts = [
  { title: 'How to Choose the Perfect Headphones', category: 'Audio', date: 'May 18, 2026', text: 'Find the right balance of sound quality, comfort, battery life, and everyday portability.' },
  { title: 'Laptop Buying Guide for Modern Work', category: 'Laptop', date: 'May 12, 2026', text: 'Compare processors, displays, memory, and battery life before choosing your next laptop.' },
  { title: 'Smart TV Features Worth Having', category: 'Television', date: 'May 06, 2026', text: 'A clear look at refresh rates, HDR, streaming platforms, and connected TV experiences.' },
]

export default function BlogPage() {
  const [selected, setSelected] = useState(null)
  return (
    <main className="bg-white py-12"><div className="mx-auto w-full max-w-[1320px] px-4">
      <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#FF624C]">Tech stories</p>
      <h1 className="mb-8 text-[36px] font-bold font-['Montserrat']">E-Shop Blog</h1>
      <div className="flex gap-6">
        {posts.map((post) => (
          <article key={post.title} className="w-[420px] overflow-hidden rounded-[12px] border border-[#E5E7EB]">
            <div className="h-[220px] bg-[linear-gradient(135deg,#303030,#FF624C)] opacity-75" />
            <div className="p-6">
              <p className="mb-2 text-[12px] font-semibold text-[#FF624C]">{post.category} / {post.date}</p>
              <h2 className="mb-3 text-[20px] font-bold">{post.title}</h2>
              <p className="mb-5 text-[13px] leading-6 text-[#6B7280]">{post.text}</p>
              <button type="button" onClick={() => setSelected(post)} className="text-[13px] font-bold text-[#FF624C]">Read More</button>
            </div>
          </article>
        ))}
      </div>
      {selected && <div className="fixed inset-0 z-[100] grid place-items-center bg-[#303030]/60 px-4"><div className="w-[560px] rounded-[12px] bg-white p-8"><div className="mb-5 flex items-center justify-between"><p className="text-[12px] font-semibold text-[#FF624C]">{selected.category}</p><button type="button" onClick={() => setSelected(null)} aria-label="Close preview"><X /></button></div><h2 className="mb-4 text-[28px] font-bold">{selected.title}</h2><p className="leading-7 text-[#6B7280]">{selected.text} Explore the key specifications and compare options to find the best fit for your needs.</p></div></div>}
    </div></main>
  )
}
