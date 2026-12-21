import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { HomePage } from './pages/HomePage'
import { ScrollToTop } from './components/utils/ScrollToTop'
import { ScrollToHash } from './components/utils/ScrollToHash'
import { Toaster } from 'sonner'
import { SeoDaRota } from './seo/useSeo'
import { LazyMotion } from 'framer-motion'

const carregarAnimacoes = () => import('./motionFeatures.js').then((m) => m.default)

const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })))
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage })))
const CurriculoPage = lazy(() => import('./pages/CurriculoPage').then((m) => ({ default: m.CurriculoPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))

export default function App() {
  return (
    <LazyMotion features={carregarAnimacoes}>
    <BrowserRouter>
      <SeoDaRota />
      <ScrollToTop />
      <ScrollToHash />
      <div className="min-h-screen bg-background text-foreground antialiased flex flex-col">
        <Navbar />
        <div className="flex-1">
          <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/curriculo" element={<CurriculoPage />} />
            <Route path='*' element={<NotFoundPage />} />
          </Routes>
          </Suspense>
        </div>
        <Footer />
      </div>

      <Toaster
        position='top-center'
        theme='system'
        richColors
        closeButton
      />
    </BrowserRouter>
    </LazyMotion>
  )
}
