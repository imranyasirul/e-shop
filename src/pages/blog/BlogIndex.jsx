import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { posts, recentPosts } from '../../Data/BlogData.js'
import BlogCard from '../../components/pages/blog/BlogCard.jsx'
import BlogSidebar from '../../components/pages/blog/BlogSidebar.jsx'
import Pagination from '../../components/common/Pagination.jsx'

export default function BlogPage() {
  const [searchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('search') ?? '')
  const [activeCategory, setActiveCategory] = useState(() => searchParams.get('category') ?? '')
  const [activeTag, setActiveTag] = useState(() => searchParams.get('tag') ?? '')
  const [currentPage, setCurrentPage] = useState(3)

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return posts.filter((post) => {
      const matchesQuery = !query || [post.title, post.author, post.badge, ...post.tags].some((value) => value.toLowerCase().includes(query))
      const matchesCategory = !activeCategory || post.categories.includes(activeCategory)
      const matchesTag = !activeTag || post.tags.includes(activeTag)
      return matchesQuery && matchesCategory && matchesTag
    })
  }, [searchQuery, activeCategory, activeTag])

  const updateSearch = (value) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const toggleCategory = (category) => {
    setActiveCategory((current) => current === category ? '' : category)
    setCurrentPage(1)
  }

  const toggleTag = (tag) => {
    setActiveTag((current) => current === tag ? '' : tag)
    setCurrentPage(1)
  }

  const resetFilters = () => {
    setSearchQuery('')
    setActiveCategory('')
    setActiveTag('')
    setCurrentPage(1)
  }

  return (
    <main className="bg-white">
      <section className="bg-white pt-10 pb-14">
        <div className="mx-auto max-w-[1320px] px-4">
          <div className="flex min-h-[240px] w-full flex-col items-start justify-center surface-card px-6 py-10 sm:min-h-[320px] sm:px-12 lg:h-[380px] min-[960px]:px-20 lg:py-10">
            <h1 className="mb-3 font-heading text-[30px] font-bold leading-[1.15] text-dark sm:text-[38px] lg:text-[46px]">Tech Talk Blog</h1>
            <nav aria-label="Breadcrumb" className="flex items-center gap-3 font-body text-[13px]">
              <Link to="/" className="text-muted hover:text-primary">Home</Link>
              <span aria-hidden="true" className="text-subtle">|</span>
              <span className="font-bold text-dark">Blog</span>
            </nav>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1320px] flex-col-reverse items-start justify-between gap-10 px-4 pb-20 min-[1320px]:flex-row">
        <BlogSidebar
          searchQuery={searchQuery}
          onSearchChange={updateSearch}
          activeCategory={activeCategory}
          onToggleCategory={toggleCategory}
          activeTag={activeTag}
          onToggleTag={toggleTag}
          recentPosts={recentPosts}/>

        <div className="w-full min-[1320px]:w-[920px]">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 min-[720px]:grid-cols-2">
              {filteredPosts.map((post) => <BlogCard key={post.id} post={post}/>)}
            </div>
          ) : (
            <div className="surface-card p-8 font-body">
              <p className="mb-4 text-[14px] text-muted">No articles match these filters.</p>
              <button type="button" onClick={resetFilters} className="cursor-pointer text-[13px] font-bold text-primary hover:underline">Clear filters</button>
            </div>
          )}

          <Pagination currentPage={currentPage} totalPages={10} onPageChange={setCurrentPage} className="mt-12"/>
        </div>
      </section>

    </main>
  )
}
