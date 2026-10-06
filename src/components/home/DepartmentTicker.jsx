import { Link } from 'react-router-dom'
import useContent from '../../i18n/useContent'

// Slow, endless strip of department names under the hero. Pauses on hover.
export default function DepartmentTicker() {
  const { departments } = useContent()
  const loop = [...departments, ...departments]

  return (
    <div className="ticker-shell full-bleed overflow-hidden border-y border-[#dfe3d4] bg-white/80 py-3.5" dir="ltr">
      <div className="ticker-track">
        {loop.map((department, index) => (
          <Link
            key={`${department.slug}-${index}`}
            to={`/services/${department.slug}`}
            aria-hidden={index >= departments.length}
            tabIndex={index >= departments.length ? -1 : undefined}
            className="flex shrink-0 items-center gap-6 px-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#5d634a] transition-colors hover:text-[#20241d]"
          >
            <span>{department.name}</span>
            <span className="text-[#8d9271]" aria-hidden="true">✦</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
