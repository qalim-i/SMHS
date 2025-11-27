export default function InquiryForm({ submitLabel = 'Submit Inquiry' }) {
  const onSubmit = (e) => {
    e.preventDefault()
    alert('Thank you! We will reach out shortly.')
  }
  return (
    <form onSubmit={onSubmit} className="mt-4 grid grid-cols-1 gap-4">
      <input required className="border rounded-md px-3 py-2" placeholder="Parent Name" />
      <input required type="email" className="border rounded-md px-3 py-2" placeholder="Email" />
      <input required className="border rounded-md px-3 py-2" placeholder="Phone" />
      <select className="border rounded-md px-3 py-2">
        <option>Grade Interested</option>
        <option>Primary</option>
        <option>Secondary</option>
      </select>
      <textarea rows="4" className="border rounded-md px-3 py-2" placeholder="Message"></textarea>
      <button type="submit" className="btn-primary">{submitLabel}</button>
    </form>
  )
}