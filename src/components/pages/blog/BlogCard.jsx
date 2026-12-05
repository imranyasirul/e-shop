import { Clock, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../../common/Badge.jsx'
import PlaceholderBox from '../../common/PlaceholderBox.jsx'

export default function BlogCard({ post }) {
  return (
    <article className="group cursor-pointer rounded-[16px] border border-transparent p-5 transition-all duration-200 hover:border-line-strong">
      <Link to={`/blog/${post.id}`} aria-label={`Read article: ${post.title}`} className="block w-full cursor-pointer text-left">
        <PlaceholderBox as="span" ariaHidden={false} className="relative mb-5 block h-[250px] w-full rounded-[12px]">
          <Badge className="absolute top-4 left-4 px-4 py-1.5 font-body text-[12px] font-semibold">{post.badge}</Badge>
        </PlaceholderBox>
        <span className="mb-4 block font-heading text-[18px] font-bold leading-[1.4] text-dark transition-colors group-hover:text-primary">{post.title}</span>
        <span className="flex flex-wrap items-center gap-x-6 gap-y-2 font-body text-[12px] text-muted">
          <span className="flex items-center gap-2"><User size={14}  className="text-dark"/>{post.author}</span>
          <span className="flex items-center gap-2"><Clock size={14}  className="text-dark"/>{post.date}</span>
        </span>
      </Link>
    </article>
  )
}
