import { Link } from 'react-router-dom'
import useContent from '../../i18n/useContent'

// Slow, endless strip of department names under the hero. Pauses on hover.
export default function DepartmentTicker() {
  const { departments } = useContent()
  const loop = [...departments, ...departments]

  return (
    <div className="ticker-shell full-bleed overflow-hidden border-y border-[#E2DBD0] bg-[#F7F3ED]" dir="ltr">
      <div className="ticker-track">
        {loop.map((department, index) => (
          <Link
            key={`${department.slug}-${index}`}
            to={`/services/${department.slug}`}
            aria-hidden={index >= departments.length}
            tabIndex={index >= departments.length ? -1 : undefined}
            className="flex min-h-12 shrink-0 items-center gap-6 px-3 brand-label text-[#5E6349] transition-colors hover:text-[#241F1B]"
          >
            <span>{department.name}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#8D9270]" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  )
}
