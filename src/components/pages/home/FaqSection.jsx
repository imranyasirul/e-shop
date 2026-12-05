import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import questions from '../../../Data/FaqData.js'
import SectionWrapper from '../../common/SectionWrapper.jsx'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(3)

  return (
    <SectionWrapper className="bg-surface" padding="py-16" containerClassName="flex flex-col items-stretch justify-between gap-10 min-[1280px]:flex-row min-[1280px]:items-center min-[1280px]:gap-12">
        <div className="flex w-full flex-col gap-4 min-[1280px]:w-[780px]">
          {questions.map(({ question, answer }, index) => {
            const isOpen = openIndex === index

            return (
              <article key={question} className="cursor-pointer rounded-[12px] bg-white px-7 py-5 shadow-xs transition">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpenIndex(isOpen ? null : index)} className="flex w-full items-center gap-4 text-left">
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${isOpen ? 'border border-primary text-primary' : 'bg-primary text-white'}`}>
                    {isOpen ? <ChevronDown size={15}/> : <ChevronRight size={15}/>}
                  </span>
                  <span className="font-body text-[16px] font-bold text-dark">{question}</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="pl-11 pt-3 font-body text-[14px] leading-[1.65] text-muted">{answer}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        <div className="relative flex w-full flex-col items-start min-[1280px]:w-[420px]">
          <div className="mb-12 grid w-[72px] grid-cols-4 gap-3 self-end">
            {Array.from({ length: 16 }, (_, index) => (
              <span key={index} className={`h-2 w-2 rounded-full ${[1, 2].includes(index) ? 'bg-dark' : index === 5 ? 'bg-dark' : index === 6 ? 'bg-primary' : 'bg-white'}`}/>
            ))}
          </div>
          <h2 className="max-w-[280px] font-heading text-[34px] leading-[1.2] font-bold text-dark">Frequently Asked Questions</h2>
          <p className="mt-4 mb-8 max-w-[330px] font-body text-[14px] leading-[1.6] text-muted">Questions that get asked the most by our clients. Get any burning questions?</p>
          <Link to="/contact" className="cursor-pointer rounded-[8px] bg-primary px-8 py-3.5 font-body text-[14px] font-semibold text-white hover:bg-primary-hover">
            Ask A Question
          </Link>
        </div>
    </SectionWrapper>
  )
}
