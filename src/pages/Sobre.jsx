import { timeline } from '../data/content'

export default function Sobre() {
  return <section><h2 className='section-title'>Sobre</h2><div className='card'><p className='mb-4'>Rainier de Carvalho é cantor e compositor de Manaus, com carreira iniciada aos 18 anos e sólida trajetória na MPB, toadas de boi-bumbá e música mística com identidade amazônica.</p><ul className='space-y-2 list-disc pl-5'>{timeline.map((t) => <li key={t}>{t}</li>)}</ul></div></section>
}
