import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Etudiants from './pages/Etudiants'
import Documents from './pages/Documents'
import Visa from './pages/Visa'
import Event from './pages/Event'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/etudiants" element={<Etudiants />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/visa" element={<Visa />} />
          <Route path="/actualites" element={<Event />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
