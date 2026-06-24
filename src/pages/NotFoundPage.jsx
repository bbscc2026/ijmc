import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="page-shell">
      <section className="section-shell reveal text-center">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-cyan-700">404</p>
        <h1 className="mt-2 font-heading text-5xl text-slate-900">Page Not Found</h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          The page you requested is not available. Return to the homepage to continue browsing IJMC.
        </p>
        <Link to="/" className="btn-primary mt-8 inline-flex">
          Go to Home
        </Link>
      </section>
    </main>
  )
}
