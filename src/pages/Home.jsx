import { motion } from 'framer-motion'
import { artist } from '../data/content'
import MusicPlayer from '../components/MusicPlayer'
import SocialFeed from '../components/SocialFeed'

export default function Home() {
  return (
    <section className='space-y-8'>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className='card bg-[url("https://images.unsplash.com/photo-1516280440614-37939bbacd81")] bg-cover bg-center min-h-[380px] relative'>
        <div className='absolute inset-0 bg-black/60 rounded-2xl p-8 flex flex-col justify-end'>
          <h2 className='text-4xl md:text-6xl font-bold text-goldleaf'>{artist.name}</h2>
          <p className='mt-3 text-lg'>{artist.tagline}</p>
          <div className='mt-5 flex gap-3 flex-wrap'>
            <a href='/discografia' className='px-4 py-2 bg-goldleaf text-black rounded-full'>Ouvir músicas</a>
            <a href='/agenda' className='px-4 py-2 border rounded-full'>Ver agenda</a>
            <a href='/contato' className='px-4 py-2 border rounded-full'>Contato</a>
          </div>
        </div>
      </motion.div>
      <MusicPlayer />
      <SocialFeed />
    </section>
  )
}
