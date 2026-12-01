import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const submit = (event) => { event.preventDefault(); setSent(true) }
  return (
    <main className="bg-white py-12"><div className="mx-auto w-full max-w-[1320px] px-4">
      <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#FF624C]">Get in touch</p>
      <h1 className="mb-8 text-[36px] font-bold font-['Montserrat']">Contact Us</h1>
      <div className="flex gap-8">
        <aside className="w-[380px] rounded-[12px] bg-[#F3F4F6] p-8">
          <h2 className="mb-6 text-[22px] font-bold">Our Store</h2>
          <div className="mb-5 flex items-start gap-3"><MapPin className="text-[#FF624C]" size={20} /><span className="text-[14px]">123 Main Street, Anytown USA</span></div>
          <div className="mb-5 flex items-start gap-3"><Phone className="text-[#FF624C]" size={20} /><span className="text-[14px]">+1 (555) 123-4567</span></div>
          <div className="flex items-start gap-3"><Mail className="text-[#FF624C]" size={20} /><span className="text-[14px]">hello@eshop.example</span></div>
        </aside>
        <form onSubmit={submit} className="w-[760px] rounded-[12px] border border-[#E5E7EB] p-8">
          <div className="mb-5 flex gap-4"><label className="w-[350px] text-[13px] font-semibold">Name<input required className="mt-2 h-12 w-full rounded-[8px] border border-[#D1D5DB] px-4" /></label><label className="w-[350px] text-[13px] font-semibold">Email<input required type="email" className="mt-2 h-12 w-full rounded-[8px] border border-[#D1D5DB] px-4" /></label></div>
          <label className="text-[13px] font-semibold">Message<textarea required rows="7" className="mt-2 w-full rounded-[8px] border border-[#D1D5DB] p-4" /></label>
          <button type="submit" className="mt-5 h-12 w-[180px] rounded-[8px] bg-[#FF624C] font-semibold text-white">Send Message</button>
          {sent && <p className="mt-4 text-[13px] font-semibold text-[#FF624C]">Your message has been sent.</p>}
        </form>
      </div>
    </div></main>
  )
}
