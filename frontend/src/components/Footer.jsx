export default function Footer(){
  return (
    <footer className="border-t mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} upgrad‑clone. For learning/demo only.</p>
        <nav className="flex gap-4">
          <a href="#" className="hover:text-brand">Careers</a>
          <a href="#" className="hover:text-brand">FAQs</a>
          <a href="#" className="hover:text-brand">Contact</a>
        </nav>
      </div>
    </footer>
  )
}
