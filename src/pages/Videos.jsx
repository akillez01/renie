export default function Videos() {
  const ids = ['dQw4w9WgXcQ', '3JZ4pnNtyxQ', 'kxopViU98Xo']
  return <section><h2 className='section-title'>Vídeos / Clipes</h2><div className='grid md:grid-cols-2 gap-4'>{ids.map((id) => <iframe key={id} className='w-full aspect-video rounded-2xl' src={`https://www.youtube.com/embed/${id}`} title={id} allowFullScreen />)}</div></section>
}
