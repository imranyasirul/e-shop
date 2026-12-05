import { useState } from 'react'
import { Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { blogCategories, blogTags, recentPosts as defaultRecentPosts } from '../../../Data/BlogData.js'
import PlaceholderBox from '../../common/PlaceholderBox.jsx'

export default function BlogSidebar({
  mode = 'list',
  searchQuery = '',
  onSearchChange = () => {},
  activeCategory = '',
  onToggleCategory = () => {},
  activeTag = '',
  onToggleTag = () => {},
  recentPosts = defaultRecentPosts,
}) {
  const navigate = useNavigate()
  const [detailQuery, setDetailQuery] = useState('')

  const submitDetailSearch = (event) => {
    event.preventDefault()
    navigate(`/blog?search=${encodeURIComponent(detailQuery.trim())}`)
  }

  return (
    <aside aria-label="Blog filters and recent posts" className="flex w-full shrink-0 flex-col gap-8 min-[1320px]:w-[320px]">
      <section className="w-full rounded-[16px] bg-primary p-7">
        <h2 className="mb-4 font-heading text-[18px] font-bold text-white">Blog Search</h2>
        {mode === 'list' ? (
          <div className="flex h-[48px] w-full items-center justify-between rounded-[8px] bg-white px-4">
            <input type="search" value={searchQuery} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search Article ..." aria-label="Search articles" className="h-full w-[215px] max-w-full font-body text-[13px] text-dark placeholder:text-subtle focus:outline-none" />
            <Search size={17}  aria-hidden="true" className="text-dark"/>
          </div>
        ) : (
          <form onSubmit={submitDetailSearch} className="flex h-[48px] w-full items-center justify-between rounded-[8px] bg-white px-4">
            <input type="search" value={detailQuery} onChange={(event) => setDetailQuery(event.target.value)} placeholder="Search Article ..." aria-label="Search articles" className="h-full w-[215px] max-w-full font-body text-[13px] text-dark placeholder:text-subtle focus:outline-none" />
            <button type="submit" aria-label="Submit article search" className="cursor-pointer text-dark hover:text-primary"><Search size={17}/></button>
          </form>
        )}
      </section>

      <section className="w-full rounded-[16px] bg-dark p-7 text-white">
        <h2 className="mb-4 font-heading text-[18px] font-bold text-white">Categories</h2>
        <div className="flex flex-col divide-y divide-white/15 font-body text-[13px]">
          {blogCategories.map((category) => mode === 'list' ? (
            <button key={category} type="button" onClick={() => onToggleCategory(category)} aria-pressed={activeCategory === category} className={`cursor-pointer py-3.5 text-left transition-colors hover:text-primary ${activeCategory === category ? 'text-primary' : 'text-white'}`}>
              {category}
            </button>
          ) : (
            <Link key={category} to={`/blog?category=${encodeURIComponent(category)}`} className="cursor-pointer py-3.5 text-white transition-colors hover:text-primary">{category}</Link>
          ))}
        </div>
      </section>

      <section className="w-full surface-card p-7">
        <h2 className="mb-4 font-heading text-[18px] font-bold text-dark">Tags</h2>
        <div className="flex flex-wrap gap-2.5 font-body">
          {blogTags.map((tag) => {
            const active = activeTag === tag
            return mode === 'list' ? (
              <button key={tag} type="button" onClick={() => onToggleTag(tag)} aria-pressed={active} className={`cursor-pointer rounded-[6px] border px-4 py-2 text-[12px] transition ${active ? 'border-primary bg-white font-semibold text-primary' : 'border-line bg-white text-muted hover:border-primary hover:text-primary'}`}>{tag}</button>
            ) : (
              <Link key={tag} to={`/blog?tag=${encodeURIComponent(tag)}`} className="cursor-pointer rounded-[6px] border border-line bg-white px-4 py-2 text-[12px] text-muted transition hover:border-primary hover:text-primary">{tag}</Link>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="recent-posts-title" className="w-full">
        <h2 id="recent-posts-title" className="mb-6 inline-block border-b-2 border-primary pb-2 font-heading text-[18px] font-bold text-dark">Recent Posts</h2>
        <div className="flex flex-col gap-6">
          {recentPosts.map((post) => (
            <Link key={post.id} to={`/blog/${post.id}`} className="w-full cursor-pointer text-left">
              <PlaceholderBox as="span" className="mb-3.5 block h-[185px] w-full rounded-[12px]"/>
              <span className="mb-1 block font-body text-[13px] font-bold text-dark transition-colors hover:text-primary">{post.title}</span>
              <span className="font-body text-[11px] text-subtle">{post.date}</span>
            </Link>
          ))}
        </div>
      </section>
    </aside>
  )
}
