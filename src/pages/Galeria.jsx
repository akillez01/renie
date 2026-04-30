export default function Galeria() {
  const imgs = [
    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a',
    'https://images.unsplash.com/photo-1465847899084-d164df4dedc6',
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f'
  ]
  return <section><h2 className='section-title'>Galeria</h2><div className='grid md:grid-cols-3 gap-4'>{imgs.map((src) => <img key={src} src={src} className='rounded-2xl h-56 w-full object-cover' />)}</div></section>
}
