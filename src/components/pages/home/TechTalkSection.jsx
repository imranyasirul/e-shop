import { ArrowRight, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../../common/Badge.jsx'
import PlaceholderBox from '../../common/PlaceholderBox.jsx'
import SectionWrapper from '../../common/SectionWrapper.jsx'

const articles = [
  { id: 'category-choices', title: 'Our Category Choices for Top 10 Tech Gadgets in 2023', category: 'Gadgets', date: '10 April 2023', imageHeight: 'h-[270px]' },
  { id: 'laptop-guide', title: 'How to Choose the Right Laptop for Your Needs: Our Expert Says', category: 'Tips', date: '12 April 2023', imageHeight: 'h-[245px]' },
  { id: 'smart-tv-upgrade', title: 'High Quality vs Price: Why You Should Upgrade to A Smart TV?', category: 'Review', date: '16 April 2023', imageHeight: 'h-[270px]' },
]

export default function TechTalkSection() {
  return (
    <SectionWrapper className="bg-white" padding="py-16">
        <div className="mb-10">
          <h2 className="mb-2 font-heading text-[28px] font-bold text-dark">Tech Talk</h2>
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="font-body text-[14px] text-muted">Stay up to date with the latest trends, reviews, and insights from our experts.</p>
            <Link to="/blog" className="flex items-center gap-2 font-body text-[14px] font-semibold text-primary">
              View All<ArrowRight size={16}  className="text-primary"/>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.id}
              to={`/blog/${article.id}`}
              className="w-full cursor-pointer rounded-[16px] border border-transparent p-5 transition hover:border-line-strong">
              <PlaceholderBox className={`mb-5 w-full rounded-[12px] ${article.imageHeight}`}/>
              <h3 className="mb-5 font-heading text-[18px] leading-[1.4] font-bold text-dark">{article.title}</h3>
              <div className="flex items-center justify-between">
                <Badge className="px-4 py-1.5 font-body text-[12px] font-semibold">{article.category}</Badge>
                <span className="flex items-center gap-1.5 font-body text-[12px] text-muted">
                  <Clock size={14}  className="text-dark"/>{article.date}
                </span>
              </div>
            </Link>
          ))}
        </div>
    </SectionWrapper>
  )
}
