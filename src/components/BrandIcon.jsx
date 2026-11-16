// IJMC line icons (Brand Guidelines p30): 48-unit grid, 2-unit round line, one solid dot each.
const icons = {
  dentistry: (
    <>
      <path d="M15 16c-3.5 0-6 3-6 7.5 0 5 2.5 10 3.5 14 .8 3 4 3 4.8 0l2-6.5c.6-2 3-2 3.6 0l2 6.5c.8 3 4 3 4.8 0 1-4 3.5-9 3.5-14C39 19 36.5 16 33 16c-3.4 0-5.6 2-9 2s-5.6-2-9-2Z" />
      <circle cx="24" cy="8" r="2.4" className="dot" />
    </>
  ),
  veneers: (
    <>
      <path d="M12 14c4-2.4 11-2.4 15 0 1.4 7.5.8 16.5-2 21.5-2 2.6-9 2.6-11 0-2.8-5-3.4-14-2-21.5Z" />
      <path d="M35 20v14" />
      <circle cx="35" cy="12.5" r="2.4" className="dot" />
    </>
  ),
  aligners: (
    <>
      <path d="M11 39V24a13 13 0 0 1 26 0v15" />
      <path d="M18 39V25a6 6 0 0 1 12 0v14" />
      <circle cx="24" cy="31" r="2.4" className="dot" />
    </>
  ),
  laser: (
    <>
      <path d="m11 15 4-4 15.5 15.5-4 4Z" />
      <path d="m32 32 3 3" strokeDasharray="0.1 4" />
      <circle cx="38.5" cy="38.5" r="2.4" className="dot" />
    </>
  ),
  dermatology: (
    <>
      <path d="M12 7c1.5 3.5 5 5.5 3.5 9s-4.5 3.5-2.5 6 2.5 3.5.5 5.5-4 6-2 13.5" />
      <circle cx="31" cy="22" r="6.5" />
      <path d="m36 27 5 5" />
      <circle cx="31" cy="22" r="2" className="dot" />
    </>
  ),
  skinCare: (
    <>
      <path d="M24 8c-6.5 9-10.5 15-10.5 21a10.5 10.5 0 0 0 21 0C34.5 23 30.5 17 24 8Z" />
      <circle cx="24" cy="30" r="2.4" className="dot" />
    </>
  ),
  plan: (
    <>
      <path d="M13 8h22v32H13Z" />
      <path d="M24 17h5M19 25h10M19 31h10" />
      <circle cx="19" cy="17" r="2.4" className="dot" />
    </>
  ),
  scan: (
    <>
      <path d="M9 16V9h7M32 9h7v7M39 32v7h-7M16 39H9v-7" />
      <path d="M19.5 19c-2 0-3.5 1.7-3.5 4.3 0 3 1.4 5.7 2 8 .5 1.8 2.3 1.8 2.8 0l1-3.4c.4-1 1.8-1 2.2 0l1 3.4c.5 1.8 2.3 1.8 2.8 0 .6-2.3 2-5 2-8 0-2.6-1.5-4.3-3.5-4.3-2 0-3 1.1-4.5 1.1s-2.5-1.1-4.5-1.1Z" />
      <circle cx="24" cy="25" r="1.8" className="dot" />
    </>
  ),
  appointment: (
    <>
      <path d="M9 13h30v26H9ZM9 20h30M17 8v8M31 8v8" />
      <path d="M15 27h3M22.5 27h3M30 27h3M15 33h3M22.5 33h3" />
      <circle cx="31.5" cy="33" r="2.2" className="dot" />
    </>
  ),
  message: (
    <>
      <path d="M8 10h32v21H22l-8 7v-7H8Z" />
      <path d="M22 20.5h11" />
      <circle cx="15.5" cy="20.5" r="2.4" className="dot" />
    </>
  ),
  location: (
    <>
      <path d="M24 41s12-10.5 12-20a12 12 0 0 0-24 0c0 9.5 12 20 12 20Z" />
      <circle cx="24" cy="21" r="2.8" className="dot" />
    </>
  ),
  hours: (
    <>
      <circle cx="24" cy="24" r="15" />
      <path d="M24 15v9l6.5 4" />
      <circle cx="24" cy="24" r="2.4" className="dot" />
    </>
  ),
  aftercare: (
    <>
      <path d="M37.5 21A14 14 0 1 1 31 11.4" />
      <path d="M31 6.5v5.5h5.5" />
      <circle cx="24" cy="24" r="2.4" className="dot" />
    </>
  ),
}

// Department → icon. Departments without a brand icon simply show none.
export const departmentIcon = {
  dentistry: 'dentistry',
  orthodontics: 'aligners',
  veneers: 'veneers',
  'childrens-teeth': 'dentistry',
  'cosmetology-skin-care': 'skinCare',
  dermatology: 'dermatology',
  laser: 'laser',
}

export default function BrandIcon({ name, className = 'h-8 w-8' }) {
  const icon = icons[name]
  if (!icon) return null

  return (
    <svg
      viewBox="0 0 48 48"
      className={`brand-icon ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon}
    </svg>
  )
}
