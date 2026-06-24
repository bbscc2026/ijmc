import { Link } from 'react-router-dom'
import SectionTitle from '../SectionTitle'

export default function SpecialistsSection({ specialists, destinationText }) {
  return (
    <section className="section-shell reveal scroll-reveal bg-[#fffdfa]">
      <SectionTitle
        eyebrow="Our Specialists"
        title="Your Destination for Beauty, Health & Healing"
        text={destinationText}
      />
      <div className="scroll-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {specialists.slice(0, 3).map((doctor) => (
          <article key={doctor.name} className="stagger-item overflow-hidden rounded-[1.6rem] border border-[#e5daca] bg-white shadow-[0_18px_40px_-36px_rgba(35,25,14,0.35)]">
            <img src={doctor.image} alt={doctor.name} className="parallax-image h-64 w-full scale-110 object-cover" />
            <div className="p-4">
              <h3 className="font-heading text-2xl text-slate-900">{doctor.name}</h3>
              <p className="text-sm font-medium text-[#8a6b4c]">{doctor.focus}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6">
        <Link to="/specialists" className="btn-secondary rounded-full">View All Doctors</Link>
      </div>
    </section>
  )
}
