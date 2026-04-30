import { discography } from '../data/content'

export default function Discografia() {
  return <section><h2 className='section-title'>Discografia</h2><div className='grid md:grid-cols-2 gap-4'>{discography.map((d) => <article key={d.title} className='card'><h3 className='text-2xl text-goldleaf'>{d.title} <span className='text-sm text-white/80'>({d.year})</span></h3><ul className='mt-3 list-disc pl-5'>{d.tracks.map((t) => <li key={t}>{t}</li>)}</ul></article>)}</div></section>
}
