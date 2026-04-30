import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Discografia from './pages/Discografia'
import Agenda from './pages/Agenda'
import Videos from './pages/Videos'
import Galeria from './pages/Galeria'
import Contato from './pages/Contato'

export default function App() {
  return <Layout><Routes>
    <Route path='/' element={<Home />} />
    <Route path='/sobre' element={<Sobre />} />
    <Route path='/discografia' element={<Discografia />} />
    <Route path='/agenda' element={<Agenda />} />
    <Route path='/videos' element={<Videos />} />
    <Route path='/galeria' element={<Galeria />} />
    <Route path='/contato' element={<Contato />} />
  </Routes></Layout>
}
