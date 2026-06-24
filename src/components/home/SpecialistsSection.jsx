import { Link } from 'react-router-dom'
import SectionTitle from '../SectionTitle'

export default function SpecialistsSection({ specialists, destinationText }) {
  return (
    <section className="section-shell reveal scroll-reveal">
      <SectionTitle
        eyebrow="Our Specialists"
        title="Your Destination for Beauty, Health & Healing"
        text={destinationText}
      />
      <div className="scroll-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {specialists.slice(0, 3).map((doctor) => (
          <article key={doctor.name} className="stagger-item overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <img src={doctor.image} alt={doctor.name} className="parallax-image h-64 w-full scale-110 object-cover" />
            <div className="p-4">
              <h3 className="font-heading text-2xl text-slate-900">{doctor.name}</h3>
              <p className="text-sm text-slate-600">{doctor.focus}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6">
        <Link to="/specialists" className="btn-secondary">View All Doctors</Link>
      </div>
    </section>
  )
}
