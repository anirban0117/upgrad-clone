export default function Navbar(){
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-brand" />
          <span className="font-extrabold tracking-tight">upgrad<span className="text-brand">‑clone</span></span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#" className="hover:text-brand">Courses</a>
          <a href="#" className="hover:text-brand">Degrees</a>
          <a href="#" className="hover:text-brand">For Business</a>
          <a href="#" className="hover:text-brand">About</a>
        </nav>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-full border hover:bg-gray-50">Log in</button>
          <button className="px-4 py-2 rounded-full bg-brand text-white shadow-soft hover:bg-brand-dark">Sign up</button>
        </div>
      </div>
    </header>
  )
}
