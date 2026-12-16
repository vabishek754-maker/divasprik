import { ArrowLeft } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { SEO } from '../seo/SEO'
import { Button } from '../components/common/Button'
import { NetworkMark } from '../components/common/NetworkMark'
import { LiquidBackground } from '../components/common/LiquidBackground'
import { mainNav } from '../data/navigation'
import { Link } from 'react-router-dom'

export default function NotFound() {
  const { pathname } = useLocation()
  return (
    <>
      <SEO title="Page not found | Divasprik" description="The page you are looking for could not be found." path={pathname} noindex />
      <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden pt-32 pb-20">
        <LiquidBackground variant="hero" />
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="t-eyebrow">Error 404</p>
            <h1 className="t-display mt-5">
              Lost in the <span className="serif-accent text-gradient">network.</span>
            </h1>
            <p className="t-lead mt-6 max-w-md">The page you are looking for has moved or no longer exists. Let&rsquo;s get you back on track.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/" icon={<ArrowLeft className="h-4 w-4" />}>
                Back to home
              </Button>
              <Button to="/contact" variant="secondary">
                Contact us
              </Button>
            </div>
            <nav aria-label="Popular pages" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {mainNav.slice(1).map((n) => (
                <Link key={n.to} to={n.to} className="font-semibold text-violet hover:text-magenta">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <NetworkMark className="mx-auto w-full max-w-md animate-float" />
        </div>
      </section>
    </>
  )
}
