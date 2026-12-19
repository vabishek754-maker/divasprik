import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { PageErrorBoundary } from './components/layout/PageErrorBoundary'
import { PageTransition } from './components/layout/PageTransition'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { Loader } from './components/layout/Loader'
import { getLenis, scrollToTarget, ScrollTrigger } from './lib/animations'
import { legacyRedirects } from './seo/routeMeta'
import Home from './pages/Home'

// Route-level code splitting. Home is eager because it is the most common entry and its LCP matters most.
const About = lazy(() => import('./pages/About'))
const Products = lazy(() => import('./pages/Products'))
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const Portfolio = lazy(() => import('./pages/Portfolio'))
const PortfolioDetails = lazy(() => import('./pages/PortfolioDetails'))
const Blogs = lazy(() => import('./pages/Blogs'))
const BlogDetails = lazy(() => import('./pages/BlogDetails'))
const Contact = lazy(() => import('./pages/Contact'))
const Admin = lazy(() => import('./admin/Admin'))
const NotFound = lazy(() => import('./pages/NotFound'))
const PrivacyPolicy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.PrivacyPolicy })))
const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })))

function PageFallback() {
  return (
    <div className="flex min-h-[80svh] items-center justify-center" role="status" aria-label="Loading page">
      <span className="bg-brand h-10 w-10 animate-pulse rounded-full opacity-60" />
    </div>
  )
}

/** Scroll to the top of each new page, or to its #hash target once the page has mounted. */
function useRouteScroll(pathname: string, hash: string) {
  useEffect(() => {
    if (hash) {
      const t = window.setTimeout(() => {
        ScrollTrigger.refresh()
        scrollToTarget(hash)
      }, 650)
      return () => window.clearTimeout(t)
    }
  }, [pathname, hash])
}

export default function App() {
  const location = useLocation()
  useRouteScroll(location.pathname, location.hash)

  const onExitComplete = () => {
    const l = getLenis()
    if (l) l.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }

  // The admin panel is a separate tool: no site navigation, loader or smooth scrolling.
  if (/^\/admin\/?$/.test(location.pathname)) {
    return (
      <PageErrorBoundary>
        <Suspense fallback={<PageFallback />}>
          <Admin />
        </Suspense>
      </PageErrorBoundary>
    )
  }

  return (
    <>
      <SmoothScroll />
      <Loader />
      <Navbar />
      <main id="main" tabIndex={-1} className="relative z-[2] outline-none">
        <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
          <PageTransition key={location.pathname}>
            <PageErrorBoundary>
            <Suspense fallback={<PageFallback />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:slug" element={<ProductDetails />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/portfolio/:slug" element={<PortfolioDetails />} />
                <Route path="/blogs" element={<Blogs />} />
                <Route path="/blogs/:slug" element={<BlogDetails />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<Terms />} />
                {legacyRedirects.map((r) => (
                  <Route key={r.from} path={r.from} element={<Navigate to={r.to} replace />} />
                ))}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            </PageErrorBoundary>
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}
