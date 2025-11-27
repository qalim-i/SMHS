import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-rose">
      <div className="container-pro py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
        <div>
          <p className="font-serif text-lg font-semibold text-gray-900">St. Mary’s High School</p>
          <p className="text-gray-600 mt-2">Founded in 1890 by Rev. Fr. Leopold Freken SJ under the Belgaum Diocese Board of Education.</p>
        </div>
        <div>
          <p className="subtitle">Contact</p>
          <p className="mt-2 text-gray-700">Keshwapur, Hubli, Dharwad, Karnataka, India – 580023</p>
          <p className="text-gray-700">Email: info@stmaryshubli.edu</p>
          <p className="text-gray-700">Phone: +91 836-XXXXXXX</p>
        </div>
        <div>
          <p className="subtitle">Quick Links</p>
          <ul className="mt-2 space-y-2">
            <li><NavLink to="/admissions" className="hover:text-raspberry">Admissions</NavLink></li>
            <li><NavLink to="/academics" className="hover:text-raspberry">Academics</NavLink></li>
            <li><NavLink to="/events" className="hover:text-raspberry">Events</NavLink></li>
            <li><NavLink to="/contact" className="hover:text-raspberry">Contact Us</NavLink></li>
          </ul>
        </div>
        <div>
          <p className="subtitle">Enroll Now?</p>
          <div className="mt-2 flex gap-2">
            <NavLink to="/admissions" className="btn-primary">Apply Now</NavLink>
            <NavLink to="/contact" className="btn-secondary">Download Prospectus</NavLink>
          </div>
        </div>
      </div>
      <div className="mt-6 text-center text-xs text-gray-600">  {new Date().getFullYear()} St. Mary’s High School. All rights reserved.</div>
    </footer>
  )
}