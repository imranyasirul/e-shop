import { useRef, useState } from 'react'
import { MessageCircle, ThumbsUp } from 'lucide-react'
import { additionalBlogComments, blogArticleComments } from '../../../Data/BlogData.js'
import Input from '../../common/Input.jsx'
import PlaceholderBox from '../../common/PlaceholderBox.jsx'
import StarRating from '../../common/StarRating.jsx'

function CommentItem({ comment, onLike, onReply }) {
  return (
    <article className="flex items-start gap-5">
      <PlaceholderBox className="h-12 w-12 shrink-0 rounded-full"/>
      <div className="w-full min-[1320px]:w-[840px]">
        <h3 className="mb-1 font-body text-[14px] font-bold text-dark">{comment.author}</h3>
        <div className="mb-2.5 flex flex-wrap items-center gap-3 font-body text-[12px] text-subtle">
          <StarRating size={12}/>
          <span aria-hidden="true">|</span>
          <span>{comment.time}</span>
          <span aria-hidden="true">|</span>
          <button type="button" aria-label={`${comment.liked ? 'Unlike' : 'Like'} ${comment.author}'s comment`} aria-pressed={comment.liked} onClick={() => onLike(comment.id)} className={`cursor-pointer transition-colors ${comment.liked ? 'text-primary' : 'text-subtle hover:text-primary'}`}>
            <ThumbsUp size={14} fill={comment.liked ? 'currentColor' : 'none'} className="text-primary"/>
          </button>
          <button type="button" aria-label={`Reply to ${comment.author}`} onClick={onReply} className="cursor-pointer text-subtle transition-colors hover:text-primary">
            <MessageCircle size={14} fill="currentColor" className="text-subtle"/>
          </button>
        </div>
        <p className="font-body text-[13px] leading-[1.65] text-body-muted">{comment.text}</p>
      </div>
    </article>
  )
}

export default function BlogComments({ setCommentsCount }) {
  const reviewRef = useRef(null)
  const [comments, setComments] = useState(blogArticleComments)
  const [loadedMore, setLoadedMore] = useState(0)
  const [review, setReview] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [formError, setFormError] = useState('')

  const toggleLike = (commentId) => {
    setComments((current) => current.map((comment) => comment.id === commentId ? { ...comment, liked: !comment.liked } : comment))
  }

  const loadMoreComments = () => {
    const comment = additionalBlogComments[loadedMore]
    if (!comment) return
    setComments((current) => [...current, comment])
    setLoadedMore((current) => current + 1)
  }

  const submitComment = (event) => {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanReview = review.trim()
    if (!cleanName || !cleanReview || !email.trim()) {
      setFormError('Please complete all required fields before submitting.')
      return
    }

    setComments((current) => [
      { id: `visitor-${Date.now()}`, author: cleanName, time: 'just now', liked: false, text: cleanReview },
      ...current,
    ])
    setCommentsCount((current) => current + 1)
    setReview('')
    setName('')
    setEmail('')
    setFormError('')
  }

  return (
    <>
      <section aria-labelledby="comments-heading" className="mb-12">
        <h2 id="comments-heading" className="mb-8 font-heading text-[26px] font-bold text-dark">Comments</h2>
        <div className="mb-9 flex flex-col gap-8">
          {comments.map((comment) => <CommentItem key={comment.id} comment={comment} onLike={toggleLike} onReply={() => reviewRef.current?.focus()} />)}
        </div>
        {loadedMore < additionalBlogComments.length && (
          <div className="flex justify-center">
            <button type="button" onClick={loadMoreComments} className="cursor-pointer rounded-[8px] border border-primary px-8 py-3 font-body text-[13px] font-semibold text-primary transition hover:bg-primary hover:text-white">Load More Comments</button>
          </div>
        )}
      </section>

      <section className="w-full surface-card p-7 min-[720px]:p-11">
        <h2 className="mb-2 font-heading text-[28px] font-bold text-dark">Leave A Comment</h2>
        <p className="mb-7 font-body text-[12px] text-muted">Your email will not be shown on the comment section. Required fields are marked. <span className="text-primary">*</span></p>
        <form onSubmit={submitComment} className="font-body">
          <Input id="review-message" label="Your Review" required as="textarea" ref={reviewRef} value={review} onChange={(event) => setReview(event.target.value)} placeholder="Enter your review message ..." className="mb-6" labelClassName="text-[13px]" inputClassName="h-[135px] resize-none p-4" />
          <div className="mb-7 flex flex-col justify-between gap-6 min-[720px]:flex-row">
            <Input id="review-name" label="Name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Amelia Robert" className="w-full min-[720px]:w-[408px]" labelClassName="text-[13px]" inputClassName="h-[50px]" />
            <Input id="review-email" label="Email" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="amelia.watson@eshop.com" className="w-full min-[720px]:w-[408px]" labelClassName="text-[13px]" inputClassName="h-[50px]" />
          </div>
          {formError && <p role="alert" className="mb-4 text-[12px] text-error-dark">{formError}</p>}
          <button type="submit" className="cursor-pointer rounded-[8px] bg-primary px-9 py-3.5 text-[14px] font-semibold text-white transition hover:bg-primary-hover">Submit</button>
        </form>
      </section>
    </>
  )
}
