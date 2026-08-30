import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Logos from './components/Logos'
import Features from './components/Features'
import Workflow from './components/Workflow'
import Stats from './components/Stats'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Faq from './components/Faq'
import Cta from './components/Cta'
import Footer from './components/Footer'
import './App.css'

const SECTIONS = [Hero, Logos, Features, Workflow, Stats, Pricing, Testimonials, Faq, Cta]

function App() {
  return (
    <div className="page">
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      <Navbar />
      <main>
        {SECTIONS.map((Section, idx) => (
          <Section key={idx} />
        ))}
      </main>
      <Footer />
    </div>
  )
}

export default App
