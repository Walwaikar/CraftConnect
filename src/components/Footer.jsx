export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 md:grid-cols-3">
        <div>
          <h3 className="text-white text-lg font-semibold">CraftConnect</h3>
          <p className="mt-4 text-sm leading-6">A premium home services marketplace connecting customers with trusted professionals for every repair, renovation, and cleaning need.</p>
        </div>
        <div>
          <h3 className="text-white text-lg font-semibold">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>Electrician</li>
            <li>Plumber</li>
            <li>Painter</li>
            <li>Carpenter</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white text-lg font-semibold">Support</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>Help Center</li>
            <li>Privacy</li>
            <li>Terms</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 mt-10 pt-6 text-sm text-slate-500 text-center">© 2026 CraftConnect. Built for modern home service experiences.</div>
    </footer>
  );
}
