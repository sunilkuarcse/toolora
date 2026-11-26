
import { Routes, Route } from 'react-router-dom'

import Home from '../pages/Home/Home'
import AllTools from '../pages/AllTools/AllTools'
import Pricing from '../pages/Pricing/Pricing'
import About from '../pages/About/About'
import Contact from '../pages/Contact/Contact'
import FAQ from '../pages/FAQ/FAQ'

import PrivacyPolicy from '../pages/Legal/PrivacyPolicy'
import TermsConditions from '../pages/Legal/TermsConditions'
import Disclaimer from '../pages/Legal/Disclaimer'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tools" element={<AllTools />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/faq" element={<FAQ />} />

      {/* Legal Pages */}
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsConditions />} />
      <Route path="/disclaimer" element={<Disclaimer />} />
    </Routes>
  )
}

export default AppRoutes
