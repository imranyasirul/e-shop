import { useState } from 'react'
import StarRating from '../../common/StarRating.jsx'

function SpecificationRow({ label, value }) {
  return (
    <div className="flex items-start gap-0">
      <span className="w-[130px] shrink-0 font-semibold text-dark">{label}</span>
      <span className="text-muted">{value}</span>
    </div>
  )
}

export default function ProductSpecsTabs({ product, specificationColumns, description }) {
  const [activeTab, setActiveTab] = useState('Specification')
  const [reviewName, setReviewName] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const [submittedReviews, setSubmittedReviews] = useState([])

  const submitReview = (event) => {
    event.preventDefault()
    setSubmittedReviews((current) => [
      { name: reviewName.trim(), text: reviewText.trim(), rating: reviewRating },
      ...current,
    ])
    setReviewName('')
    setReviewText('')
    setReviewRating(5)
  }

  return (
    <section className="mx-auto w-full max-w-[1320px] border-b border-line px-4 pt-12 pb-16">
      <div className="mb-9 flex items-center gap-6 overflow-x-auto sm:gap-12">
        {['Description', 'Specification', 'Return', 'Reviews'].map((tab) => (
          <button key={tab} type="button" onClick={() => setActiveTab(tab)} aria-pressed={activeTab === tab} className={`shrink-0 cursor-pointer border-b-2 pb-2.5 font-heading text-[16px] font-bold sm:text-[18px] ${activeTab === tab ? 'border-primary text-dark' : 'border-transparent text-subtle hover:text-dark'}`}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Specification' && (
        <div className="grid grid-cols-1 gap-6 font-body text-[13px] lg:grid-cols-2 lg:gap-12">
          {specificationColumns.map((column, columnIndex) => (
            <div key={columnIndex} className="flex w-full flex-col gap-6">
              {column.map(([label, value]) => <SpecificationRow key={label} label={label} value={value}/>)}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Description' && (
        <div className="max-w-[950px] font-body text-[14px] leading-[1.8] text-muted">
          <p>{description}</p>
          <p className="mt-4">Designed to keep your setup comfortable and productive, it brings together quality materials, dependable performance, and practical features for work and play.</p>
        </div>
      )}

      {activeTab === 'Return' && (
        <div className="max-w-[950px] font-body text-[14px] leading-[1.8] text-muted">
          <h2 className="mb-2 font-semibold text-dark">Easy returns within 30 days</h2>
          <p>Contact our support team to start a return. Products must be in their original condition and include their packaging and accessories. Refunds are issued to the original payment method after inspection.</p>
        </div>
      )}

      {activeTab === 'Reviews' && (
        <div className="flex flex-col items-start gap-8 xl:flex-row xl:gap-12">
          <div className="w-full xl:w-[430px]">
            <div className="mb-5 flex items-center gap-3">
              <span className="font-heading text-[34px] font-bold text-dark">{product.rating ?? 5}.0</span>
              <div>
                <StarRating rating={product.rating ?? 5}/>
                <p className="mt-1 font-body text-[12px] text-muted">{(product.reviews ?? 142) + submittedReviews.length} customer reviews</p>
              </div>
            </div>
            {submittedReviews.map((review, index) => (
              <article key={`${review.name}-${index}`} className="mb-4 border-t border-line pt-4 font-body text-[13px]">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-semibold text-dark">{review.name}</span>
                  <StarRating rating={review.rating} size={13}/>
                </div>
                <p className="text-muted">{review.text}</p>
              </article>
            ))}
          </div>
          <form onSubmit={submitReview} className="flex w-full flex-col gap-3 font-body xl:w-[600px]">
            <h2 className="font-heading text-[18px] font-bold text-dark">Write a review</h2>
            <StarRating rating={reviewRating} size={18} interactive onRatingChange={setReviewRating} className="gap-2"/>
            <input value={reviewName} onChange={(event) => setReviewName(event.target.value)} required placeholder="Your name" className="input-field h-11" />
            <textarea value={reviewText} onChange={(event) => setReviewText(event.target.value)} required rows={4} placeholder="Share your experience" className="input-field resize-y p-4" />
            <button type="submit" className="self-start rounded-[8px] bg-primary px-6 py-3 text-[13px] font-semibold text-white hover:bg-primary-hover">Submit Review</button>
          </form>
        </div>
      )}
    </section>
  )
}
