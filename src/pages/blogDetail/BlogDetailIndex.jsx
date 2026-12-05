import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MessageSquare,
  User,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Badge from '../../components/common/Badge.jsx'
import SocialLinks from '../../components/common/SocialLinks.jsx'
import {
  categoryChoiceArticle,
  posts,
  recentPosts,
  trendArticle,
  trendConclusion,
  trendIntroduction,
  trendSections,
} from '../../Data/BlogData.js'
import BlogComments from '../../components/pages/blog/BlogComments.jsx'
import BlogSidebar from '../../components/pages/blog/BlogSidebar.jsx'

const allArticles = [trendArticle, ...posts, ...recentPosts, categoryChoiceArticle]

const relatedArticles = [
  {
    id: 'tablet-products',
    title: 'Top 10 Best-Selling Products of the Month: Tablet Edition',
    category: 'Review',
    date: '6 April 2023',
  },
  {
    id: 'smart-office',
    title: 'Learning about The Future of Smart Office Technology in 2023',
    category: 'Trends',
    date: '2 April 2023',
  },
  {
    id: 'gaming-gadget',
    title: 'How to Choose the Right Gaming Gadget for Your Needs',
    category: 'Tips',
    date: '10 April 2023',
  },
]

function BlogDetailContent({ id }) {
  const navigate = useNavigate()
  const article = allArticles.find((item) => item.id === id) ?? trendArticle
  const [commentsCount, setCommentsCount] = useState(432)
  const [shareMessage, setShareMessage] = useState('')

  const articleIndex = allArticles.findIndex((item) => item.id === article.id)
  const previousArticle = allArticles[(articleIndex - 1 + allArticles.length) % allArticles.length]
  const nextArticle = allArticles[(articleIndex + 1) % allArticles.length]
  const isTrendArticle = article.id === trendArticle.id
  const articleTags = article.tags ?? trendArticle.tags
  const shareUrl = window.location.href

  const copyArticleLink = async () => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard access is unavailable')
      await navigator.clipboard.writeText(shareUrl)
      setShareMessage('Article link copied.')
    } catch {
      setShareMessage('Copy this page address to share the article.')
    }
  }

  const goToArticle = (targetArticle) => {
    navigate(`/blog/${targetArticle.id}`)
  }

  return (
    <main className="bg-white pt-12 pb-16">
      <nav aria-label="Breadcrumb" className="mx-auto mb-10 flex max-w-[1320px] flex-wrap items-center gap-x-4 gap-y-2 px-4 font-body text-[13px] text-muted">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span aria-hidden="true">|</span>
        <Link to="/blog" className="hover:text-primary">Blog</Link>
        <span aria-hidden="true">|</span>
        <span className="font-bold text-dark">{article.title}</span>
      </nav>

      <div className="mx-auto flex max-w-[1320px] flex-col-reverse items-start justify-between gap-10 px-4 min-[1320px]:flex-row">
        <BlogSidebar mode="detail"/>

        <article className="w-full min-[1320px]:w-[928px] min-[1320px]:shrink-0">
          <header>
            <h1 className="mb-4 max-w-[680px] font-heading text-[38px] font-bold leading-[1.2] text-dark">{article.title}</h1>
            <div className="mb-8 flex flex-wrap items-center gap-x-7 gap-y-2 font-body text-[12px] text-muted">
              <span className="flex items-center"><User size={14}  className="mr-1.5 text-dark"/>{article.author}</span>
              <span className="flex items-center"><Clock size={14}  className="mr-1.5 text-dark"/>{article.date}</span>
              <span className="flex items-center"><MessageSquare size={14}  className="mr-1.5 text-dark"/>{commentsCount} comments</span>
            </div>
          </header>

          <div aria-hidden="true" className="mb-9 h-[240px] w-full rounded-[16px] bg-placeholder sm:h-[320px] lg:h-[460px]"/>

          <div className="font-body text-[14px] leading-[1.75] text-body-muted">
            <p className="mb-9">{isTrendArticle ? trendIntroduction : article.body?.[0]}</p>
            {isTrendArticle ? (
              <div className="mb-8 flex flex-col gap-8">
                {trendSections.map((section, index) => (
                  <section key={section.title} className="flex items-start gap-6">
                    <Badge shape="circle" className="mt-0.5 h-10 w-10 shrink-0 font-body text-[13px] font-bold">{String(index + 1).padStart(2, '0')}</Badge>
                    <div className="w-full min-[1320px]:w-[840px]">
                      <h2 className="mb-2 font-body text-[15px] font-bold text-dark">{section.title}</h2>
                      <p>{section.text}</p>
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="mb-8 flex flex-col gap-6">
                {(article.body ?? []).slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            )}
            {isTrendArticle && <p className="mb-9">{trendConclusion}</p>}
          </div>

          <div className="mb-9 flex w-full flex-wrap gap-2.5 rounded-[12px] bg-surface p-6 font-body">
            {articleTags.map((tag) => (
              <Link key={tag} to={`/blog?tag=${encodeURIComponent(tag)}`} className="rounded-[6px] border border-line bg-white px-4 py-2 text-[12px] text-muted transition hover:border-primary hover:text-primary">
                {tag}
              </Link>
            ))}
          </div>

          <nav aria-label="Article navigation" className="mb-12 flex items-center justify-between border-b border-line py-6">
            <button type="button" onClick={() => goToArticle(previousArticle)} className="flex cursor-pointer items-center gap-3 font-body text-[14px] font-bold text-dark transition-colors hover:text-primary">
              <ArrowLeft size={18}/>
              Prev Post
            </button>
            <SocialLinks
              platforms={['Facebook', 'Twitter', 'Instagram']}
              size={17}
              color="dark"
              className="flex items-center gap-6"
              itemClassName="transition-colors hover:text-primary"
              hrefs={{
                Facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
                Twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`,
              }}
              actions={{ Instagram: copyArticleLink }}/>
            <button type="button" onClick={() => goToArticle(nextArticle)} className="flex cursor-pointer items-center gap-3 font-body text-[14px] font-bold text-dark transition-colors hover:text-primary">
              Next Post
              <ArrowRight size={18}/>
            </button>
          </nav>
          <p aria-live="polite" className="-mt-10 mb-12 min-h-4 font-body text-[12px] text-muted">{shareMessage}</p>

          <BlogComments setCommentsCount={setCommentsCount}/>
        </article>
      </div>

      <section aria-labelledby="related-articles-heading" className="mx-auto max-w-[1320px] px-4 pt-6 pb-20">
        <div className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 id="related-articles-heading" className="font-heading text-[28px] font-bold text-dark">Related Articles</h2>
          <Link to="/blog" className="flex items-center gap-2 font-body text-[13px] font-semibold text-primary">
            View All<ArrowRight size={15}  className="text-primary"/>
          </Link>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {relatedArticles.map((related) => (
            <Link key={related.id} to={`/blog/${related.id}`} className="group w-full cursor-pointer rounded-[16px] border border-transparent p-5 transition-all hover:border-line-strong">
              <span aria-hidden="true" className="mb-5 block h-[220px] w-full rounded-[12px] bg-placeholder sm:h-[260px]"/>
              <span className="mb-5 block font-heading text-[18px] font-bold text-dark transition-colors group-hover:text-primary">{related.title}</span>
              <span className="flex items-center justify-between">
                <Badge className="px-4 py-1.5 font-body text-[12px] font-semibold">{related.category}</Badge>
                <span className="flex items-center font-body text-[12px] text-muted"><Clock size={14}  className="mr-1.5 text-dark"/>{related.date}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

export default function BlogDetailPage() {
  const { id } = useParams()
  return <BlogDetailContent key={id} id={id}/>
}
