import BreadCrump from '../../components/common/BreadCrump.jsx'
import ContactForm from '../../components/pages/contact/ContactForm.jsx'
import ContactInfoCard from '../../components/pages/contact/ContactInfoCard.jsx'
import ContactMap from '../../components/pages/contact/ContactMap.jsx'

export default function ContactIndex() {
  return (
    <main className="bg-white">
      <ContactMap/>
      <section className="bg-white pb-20">
        <BreadCrump items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}/>
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-10 px-4 min-[1320px]:flex-row min-[1320px]:gap-12">
          <ContactForm/>
          <ContactInfoCard/>
        </div>
      </section>
    </main>
  )
}
