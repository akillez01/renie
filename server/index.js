import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

let songs = [{ id: 1, title: 'Mandala Interior', year: 2017 }]
let events = [{ id: 1, date: '2026-08-22', venue: 'Festival Sons da Floresta' }]
let photos = [{ id: 1, url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a' }]

app.get('/api/health', (_, res) => res.json({ ok: true }))

app.get('/api/songs', (_, res) => res.json(songs))
app.post('/api/songs', (req, res) => { const song = { id: Date.now(), ...req.body }; songs.push(song); res.status(201).json(song) })
app.put('/api/songs/:id', (req, res) => { songs = songs.map(s => s.id === Number(req.params.id) ? { ...s, ...req.body } : s); res.json({ ok: true }) })
app.delete('/api/songs/:id', (req, res) => { songs = songs.filter(s => s.id !== Number(req.params.id)); res.json({ ok: true }) })

app.get('/api/events', (_, res) => res.json(events))
app.post('/api/events', (req, res) => { const event = { id: Date.now(), ...req.body }; events.push(event); res.status(201).json(event) })

app.get('/api/photos', (_, res) => res.json(photos))
app.post('/api/photos', (req, res) => { const photo = { id: Date.now(), ...req.body }; photos.push(photo); res.status(201).json(photo) })

app.post('/api/ai-assistant', (req, res) => {
  const q = (req.body.message || '').toLowerCase()
  const reply = q.includes('show') ? 'Para agenda e booking, fale no WhatsApp +55 92 99987-0035.' : 'Olá! Posso ajudar com agenda, discografia e contato.'
  res.json({ reply })
})

app.listen(3001, () => console.log('API on :3001'))
