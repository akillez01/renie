import { shows } from '../data/content'

export default function Agenda() {
  const now = new Date()
  return <section><h2 className='section-title'>Shows / Agenda</h2><div className='card'><h3 className='text-xl mb-3'>Linha do tempo e próximos eventos</h3><ul className='space-y-2'>{shows.map((s) => <li key={s.date + s.venue}><strong>{new Date(s.date).toLocaleDateString('pt-BR')}</strong> — {s.venue} ({s.city}) {new Date(s.date) > now ? <span className='text-green-400'>[Futuro]</span> : <span className='text-goldleaf'>[Histórico]</span>}</li>)}</ul></div></section>
}
