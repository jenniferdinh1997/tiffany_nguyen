import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Home from './pages/Home/Home'
import NotFound from './pages/NotFound/NotFound'
import NewPatients from './pages/NewPatients/NewPatients'
import OurCare from './pages/OurCare/OurCare'

// Preview builds (VITE_HASH_ROUTER=1) use #/page links so they work on hosts without server rewrites.
const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="our-care" element={<OurCare />} />
          <Route path="new-patients" element={<NewPatients />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
