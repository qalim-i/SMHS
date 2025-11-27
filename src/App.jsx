import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { useState } from 'react'
import Hero from './components/Hero'
import AnimatedCard from './components/AnimatedCard'
import InquiryForm from './components/InquiryForm'
import Footer from './components/Footer'
import useSEO from './hooks/useSEO'
import smhsLogo from './assets/Smhs.png'
function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="border-b border-gray-200 bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="container-pro flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <div className="shrink-0"><img src="/logo.png" alt="St. Mary’s High School logo" className="h-10 w-10 sm:h-12 sm:w-12 object-contain drop-shadow-sm" /></div>
          <div>
            <p className="font-serif text-lg sm:text-xl font-semibold text-gray-900">St. Mary’s High School</p>
            <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">Premium education built on Heritage, Excellence and Bravery.</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {[
            ['/', 'Home'],
            ['/about', 'About'],
            ['/academics', 'Academics'],
            ['/admissions', 'Admissions'],
            ['/facilities', 'Facilities'],
            ['/gallery', 'Gallery'],
            ['/faculty', 'Faculty'],
            ['/events', 'Events'],
            ['/testimonials', 'Testimonials'],
            ['/blog', 'Blog'],
            ['/contact', 'Contact'],
          ].map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => 
              `hover:text-raspberry transition ${isActive ? 'text-raspberry font-semibold' : 'text-gray-700'}`
            } onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>
        <button aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden inline-flex items-center justify-center rounded-md p-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-raspberry/30">
          <span className="sr-only">Toggle menu</span>
          {open ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6l12 12" />
              <path d="M6 18l12-12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18" />
              <path d="M3 12h18" />
              <path d="M3 18h18" />
            </svg>
          )}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="container-pro py-3 grid grid-cols-1 gap-3 text-sm">
            {[
              ['/', 'Home'],
              ['/about', 'About'],
              ['/academics', 'Academics'],
              ['/admissions', 'Admissions'],
              ['/facilities', 'Facilities'],
              ['/gallery', 'Gallery'],
              ['/faculty', 'Faculty'],
              ['/events', 'Events'],
              ['/testimonials', 'Testimonials'],
              ['/blog', 'Blog'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => 
                `px-2 py-2 rounded hover:bg-gray-50 ${isActive ? 'text-raspberry font-semibold' : 'text-gray-700'}`
              } onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

 

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

function Home() {
  useSEO('St. Mary’s High School | Home', 'Premium, heritage-rich education in Hubli with strong academics, arts, and sports. Admissions open.')
  return (
    <div>
      <Hero />

      {/* Highlights */}
      <section className="container-pro py-16">
        <p className="subtitle">Our Strengths</p>
        <h2 className="section-title">Academic excellence with holistic development</h2>
        <p className="section-desc mt-3">We combine rigorous academics with rich arts and physical education, ensuring every student receives balanced, value-driven guidance.</p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Smart Classes', desc: 'Interactive digital learning with modern tools.', img: 'https://images.pexels.com/photos/6981015/pexels-photo-6981015.jpeg', alt: 'Smart classroom with digital board' },
            { title: 'Well-equipped Labs', desc: 'Practical science and computer labs.', img: 'https://images.pexels.com/photos/5212687/pexels-photo-5212687.jpeg', alt: 'Students performing experiments in lab' },
            { title: 'Sports Programs', desc: 'Structured physical education and training.', img: 'https://images.pexels.com/photos/8466907/pexels-photo-8466907.jpeg', alt: 'Students playing football on school ground' },
          ].map((card) => (
            <AnimatedCard key={card.title} title={card.title} desc={card.desc} img={card.img} alt={card.alt} />
          ))}
        </div>
      </section>
    </div>
  )
}

function About() {
  useSEO('About | St. Mary’s High School', 'Heritage and excellence since 1890. Learn about our mission, history, and values.')
  return (
    <section className="container-pro py-16">
      <h2 className="section-title">Heritage and excellence since 1890</h2>
      <p className="section-desc mt-3">Saint Mary’s High School in Keshawapur, Hubli is a leading institution offering a wide range of academic and co-curricular programs. With experienced educators and a strong commitment to holistic learning, the school ensures every student receives an exceptional educational experience across academics, arts, and physical education.</p>
      <div className="mt-8 grid sm:grid-cols-2 gap-6">
        <div className="card p-6">
          <p className="font-serif text-lg font-semibold">Founded</p>
          <p className="text-gray-700 mt-1">1890 by Rev. Fr. Leopold Freken SJ, under the Belgaum Diocese Board of Education.</p>
        </div>
        <div className="card p-6">
          <p className="font-serif text-lg font-semibold">Location</p>
          <p className="text-gray-700 mt-1">Keshwapur, Hubli, Dharwad, Karnataka, India – 580023</p>
        </div>
      </div>
    </section>
  )
}

function Academics() {
  useSEO('Academics | St. Mary’s High School', 'Structured learning across Primary and Secondary with integrated arts and PE.')
  return (
    <section className="container-pro py-16">
      <h2 className="section-title">Structured learning, strong outcomes</h2>
      <p className="section-desc mt-3">Our primary and secondary programs emphasize core subjects while integrating arts and physical education to nurture well-rounded students.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {['Primary Curriculum', 'Secondary Curriculum', 'Co-curricular (Arts & PE)'].map((title) => (
          <div key={title} className="card p-6">
            <p className="font-serif text-lg font-semibold">{title}</p>
            <p className="text-gray-700 mt-2">Designed by experienced educators, aligned with state standards, and delivered through engaging pedagogy.</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Admissions() {
  useSEO('Admissions | St. Mary’s High School', 'Transparent admissions process with guidance for parents. Apply for Primary and Secondary.')
  return (
    <section className="container-pro py-16">
      <h2 className="section-title">Join our community of excellence</h2>
      <p className="section-desc mt-3">We welcome applications for Primary and Secondary grades. Our admissions team supports parents with clear information, courteous interactions, and timely communication.</p>
      <div className="mt-10 grid lg:grid-cols-2 gap-10 items-start">
        <div className="space-y-6">
          <div>
            <p className="font-serif text-xl font-semibold text-gray-900">Simple, guided process</p>
            <ol className="mt-3 list-decimal list-inside text-gray-700 space-y-1">
              <li>Review eligibility and required documents.</li>
              <li>Submit the completed application form with supporting records.</li>
              <li>Attend the interaction or entrance (if applicable) and confirm admission.</li>
            </ol>
          </div>
          <div className="card p-6">
            <p className="font-serif text-lg font-semibold">Key information</p>
            <ul className="mt-3 text-gray-700 space-y-1 text-sm">
              <li>Grades offered: Primary and Secondary.</li>
              <li>Medium of instruction and board details can be obtained from the school office.</li>
              <li>Fee structure is shared during the admissions interaction.</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="#" className="btn-secondary">Download Prospectus</a>
              <a href="#" className="btn-primary">Apply Now</a>
            </div>
          </div>
        </div>
        <div className="card p-6">
          <p className="font-serif text-lg font-semibold">Admission Inquiry</p>
          <p className="text-gray-700 mt-2 text-sm">Share a few details and our admissions office will respond within 2–3 working days.</p>
          <InquiryForm submitLabel="Submit Admission Inquiry" />
        </div>
      </div>
    </section>
  )
}

function Facilities() {
  useSEO('Facilities | St. Mary’s High School', 'Smart classrooms, laboratories, library, and sports facilities supporting holistic learning.')
  return (
    <section className="container-pro py-16">
      <h2 className="section-title">Safe, modern, and student-centred infrastructure</h2>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {['Smart Classrooms', 'Science Laboratories', 'Computer Lab', 'Library', 'Sports Ground', 'Auditorium'].map((f) => (
          <div key={f} className="card p-6">
            <p className="font-serif text-lg font-semibold">{f}</p>
            <p className="text-gray-700 mt-2">Well-maintained and regularly upgraded to support dynamic learning.</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Gallery() {
  useSEO('Gallery | St. Mary’s High School', 'Explore campus life and student activities at St. Mary’s.')
  return (
    <section className="container-pro py-16">
      <h2 className="section-title">Life at St. Mary’s</h2>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {[1,2,3,4,5,6].map((i) => (
          <img key={i} className="card w-full aspect-[4/3] object-cover" src={`https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop`} alt={`School event photography ${i}`} />
        ))}
      </div>
    </section>
  )
}

function Faculty() {
  useSEO('Faculty | St. Mary’s High School', 'Meet our experienced educators committed to student growth and values.')
  const members = [
    { name: 'Mrs. Matilda', role: 'Principal', area: 'Leadership' },
    { name: 'Mr. Kiran Desai', role: 'Science Faculty', area: 'Physics' },
    { name: 'Ms. Priya Kulkarni', role: 'Arts Faculty', area: 'Visual Arts' },
  ]
  return (
    <section className="container-pro py-16">
      <h2 className="section-title">Experienced, dedicated educators</h2>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((m) => (
          <div key={m.name} className="card p-6">
            <div className="h-20 w-20 rounded-full bg-ice mb-4"></div>
            <p className="font-serif text-lg font-semibold">{m.name}</p>
            <p className="text-gray-700">{m.role} • {m.area}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Events() {
  useSEO('Events | St. Mary’s High School', 'Key events, celebrations, and competitions shaping our school community.')
  return (
    <section className="container-pro py-16">
      <h2 className="section-title">Celebrations, competitions, and community</h2>
      <div className="mt-8 space-y-4">
        {[1,2,3].map((i) => (
          <div key={i} className="card p-6">
            <p className="font-serif text-lg font-semibold">Annual Event {i}</p>
            <p className="text-gray-700 mt-2">Highlights from our vibrant school calendar featuring student achievements and community engagement.</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  useSEO('Contact | St. Mary’s High School', 'Reach our office for admissions, inquiries, and general support.')
  return (
    <section className="container-pro py-16">
      <h2 className="section-title">We’re here to help</h2>
      <div className="mt-8 grid lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <p className="font-serif text-lg font-semibold">Reach Us</p>
          <p className="text-gray-700 mt-2">Address: Keshwapur, Hubli, Dharwad, Karnataka, India – 580023</p>
          <p className="text-gray-700">Email: info@stmaryshubli.edu</p>
          <p className="text-gray-700">Phone: +91 836-XXXXXXX</p>
        </div>
        <div className="card p-6">
          <p className="font-serif text-lg font-semibold">Send a Message</p>
          <form className="mt-4 grid grid-cols-1 gap-4">
            <input className="border rounded-md px-3 py-2" placeholder="Your Name" />
            <input type="email" className="border rounded-md px-3 py-2" placeholder="Email" />
            <textarea rows="4" className="border rounded-md px-3 py-2" placeholder="How can we help?"></textarea>
            <button className="btn-primary">Contact Us</button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  useSEO('Testimonials | St. Mary’s High School', 'Read parent feedback highlighting trust, discipline, and academic excellence.')
  return (
    <section className="container-pro py-16">
      <h2 className="section-title">Trusted by parents</h2>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1,2,3].map((i) => (
          <div key={i} className="card p-6">
            <p className="text-gray-700">“The school’s discipline and academic rigour are unparalleled. Our child thrives here.”</p>
            <p className="mt-3 text-sm text-gray-600">— Parent of Class {i} student</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Blog() {
  useSEO('Blog | St. Mary’s High School', 'Insights on education, school updates, and thought leadership from St. Mary’s.')
  return (
    <section className="container-pro py-16">
      <h2 className="section-title">Insights and updates</h2>
      <div className="mt-8 space-y-4">
        {[1,2,3].map((i) => (
          <article key={i} className="card p-6">
            <p className="font-serif text-lg font-semibold">Article Title {i}</p>
            <p className="text-gray-700 mt-2">Thoughtful perspectives on education and school life at St. Mary’s.</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Login({ type }) {
  useSEO(`${type} Login | St. Mary’s High School`, `Secure ${type.toLowerCase()} access portal for St. Mary’s High School.`)
  return (
    <section className="container-pro py-16">
      <p className="subtitle">{type} Login</p>
      <h2 className="section-title">Secure access for {type.toLowerCase()}s</h2>
      <div className="mt-8 grid lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <form className="grid gap-4">
            <input className="border rounded-md px-3 py-2" placeholder="Email" />
            <input type="password" className="border rounded-md px-3 py-2" placeholder="Password" />
            <button className="btn-primary w-fit">Sign In</button>
          </form>
        </div>
        <div className="card p-6">
          <p className="font-serif text-lg font-semibold">Support</p>
          <p className="text-gray-700 mt-2">For access requests, please contact the school office.</p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/parent-login" element={<Login type="Parent" />} />
          <Route path="/faculty-login" element={<Login type="Faculty" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
