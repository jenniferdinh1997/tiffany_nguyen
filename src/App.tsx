import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import About from './pages/About/About'
import Approach from './pages/Approach/Approach'
import Contact from './pages/Contact/Contact'
import Faq from './pages/Faq/Faq'
import Home from './pages/Home/Home'
import NotFound from './pages/NotFound/NotFound'
import Services from './pages/Services/Services'
import WhatToExpect from './pages/WhatToExpect/WhatToExpect'

// Preview builds (VITE_HASH_ROUTER=1) use #/page links so they work on hosts without server rewrites.
const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="what-to-expect" element={<WhatToExpect />} />
          <Route path="approach" element={<Approach />} />
          <Route path="faq" element={<Faq />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
