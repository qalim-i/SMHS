export default function AnimatedCard({ title, desc, img, alt, children }) {
  return (
    <div className="card">
      {img && <img src={img} alt={alt} className="w-full h-44 object-cover" />}
      <div className="p-5">
        {title && <p className="font-serif text-xl font-semibold">{title}</p>}
        {desc && <p className="text-gray-600 mt-2">{desc}</p>}
        {children}
      </div>
    </div>
  )
}