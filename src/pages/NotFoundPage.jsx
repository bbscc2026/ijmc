import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-[#f2f2f2]">
        <div className="rounded-[0.85rem] bg-[#e8e9eb] p-8 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-slate-600">404</p>
          <h1 className="mt-2 font-heading text-5xl text-slate-900">Page Not Found</h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            The page you requested is not available. Return to the homepage to continue browsing IJMC.
          </p>
          <Link to="/" className="btn-primary mt-8 inline-flex">
            Go to Home
          </Link>
        </div>
      </section>
    </main>
  )
}
