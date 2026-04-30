import { Link } from 'react-router-dom'

const links = ['/', '/sobre', '/discografia', '/agenda', '/videos', '/galeria', '/contato']
const labels = ['Home', 'Sobre', 'Discografia', 'Agenda', 'Vídeos', 'Galeria', 'Contato']

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-abyss via-aurora/40 to-forest/40">
      <header className="sticky top-0 z-40 bg-black/40 backdrop-blur border-b border-white/10">
        <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-4 justify-between items-center">
          <h1 className="text-xl font-bold text-goldleaf">Rainier de Carvalho</h1>
          <div className="flex flex-wrap gap-3 text-sm">
            {links.map((link, i) => <Link key={link} to={link}>{labels[i]}</Link>)}
          </div>
        </nav>
      </header>
      <main className="max-w-6xl mx-auto p-4 md:p-8">{children}</main>
    </div>
  )
}
