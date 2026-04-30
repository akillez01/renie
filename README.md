# Rainier de Carvalho - Plataforma Oficial

Projeto profissional com foco em branding amazônico, performance e conversão de shows.

## Stack
- Frontend: React + Vite + TailwindCSS + Framer Motion
- Backend: Node.js + Express
- Banco (recomendado em produção): PostgreSQL ou MongoDB (neste exemplo, dados em memória)

## Estrutura
- `src/components`: Navbar, player e integrações
- `src/pages`: Home, Sobre, Discografia, Agenda, Vídeos, Galeria, Contato
- `src/data/content.js`: Conteúdo base do artista
- `server/index.js`: API CRUD (músicas, shows, fotos) + endpoint IA

## Rodar localmente
```bash
npm install
npm run dev
```
Frontend: http://localhost:5173

```bash
npm run server
```
API: http://localhost:3001

## Deploy
- Frontend: Vercel/Netlify com build `npm run build`
- Backend: Render/Railway com start `npm run server`
- Produção: conectar banco PostgreSQL/MongoDB e armazenar mídia em S3/Cloudinary

## SEO e Performance
- Meta description no `index.html`
- Rotas organizadas, layout responsivo mobile-first
- Componentização para manutenção e evolução do storytelling visual
