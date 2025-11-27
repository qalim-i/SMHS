import { NavLink } from 'react-router-dom'
import Iridescence from './Iridescence'

export default function Hero() {
  return (
    <section className="bg-hero-gradient relative overflow-hidden">
      
      {/* Background FX */}
      <div className="absolute inset-0 pointer-events-none">
        <Iridescence
          color={[0.7, 0.6, 0.8]}
          mouseReact={false}
          amplitude={0.1}
          speed={1.0}
        />
      </div>

      <div className="container-pro min-h-screen py-16 sm:py-24 grid lg:grid-cols-2 gap-10 items-center relative z-10">

        <div className="animate-hero">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-gray-900">
            Premium education built on Heritage, Excellence and Bravery.
          </h1>

          <p className="mt-5 section-desc">
            Saint Mary’s High School in Keshawapur, Hubli offers a comprehensive academic and co-curricular experience, guided by experienced educators and strong values. We inspire discipline, curiosity, and holistic growth.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <NavLink to="/admissions" className="btn-primary">Apply Now</NavLink>
            <NavLink to="/contact" className="btn-secondary">Contact Us</NavLink>
            <NavLink to="/admissions" className="btn-secondary">Download Prospectus</NavLink>
          </div>

          <div className="mt-6 text-sm text-gray-700">
            Established 1890 • Aided • Primary & Secondary • Smart Classes • Labs • Sports
          </div>
        </div>

      </div>
    </section>
  )
}
