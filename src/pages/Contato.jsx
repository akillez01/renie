import { artist } from '../data/content'

export default function Contato() {
  return <section><h2 className='section-title'>Contato / Booking</h2><div className='card space-y-4'><form className='grid gap-3'><input placeholder='Nome' className='bg-black/40 border border-white/20 rounded-lg p-2' /><input placeholder='E-mail' className='bg-black/40 border border-white/20 rounded-lg p-2' /><textarea placeholder='Mensagem' className='bg-black/40 border border-white/20 rounded-lg p-2 min-h-24' /><button className='bg-goldleaf text-black px-4 py-2 rounded-lg w-fit'>Enviar</button></form><a className='inline-block px-4 py-2 bg-green-500 rounded-lg text-black font-semibold' href={`https://wa.me/${artist.whatsapp}`}>Falar no WhatsApp</a></div></section>
}
