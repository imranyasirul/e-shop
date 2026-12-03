import { ArrowLeft } from 'lucide-react'
import Container from './Container.jsx'
import Btn from './Btn.jsx'

export default function ErrorPage() {
  return (
    <main className="bg-white py-24">
      <Container className="flex flex-col items-center text-center">
        <p className="mb-3 font-body text-[14px] font-semibold text-primary">404</p>
        <h1 className="mb-4 font-heading text-[36px] font-bold text-dark">Page Not Found</h1>
        <p className="mb-8 max-w-[440px] font-body text-[14px] leading-[1.7] text-muted">The page you’re looking for doesn’t exist or has moved.</p>
        <Btn to="/" className="gap-2"><ArrowLeft size={16}/>Back to Home</Btn>
      </Container>
    </main>
  )
}
