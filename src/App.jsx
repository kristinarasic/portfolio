import './App.css'
import Hero from './sections/Hero'
import AboutMe from './sections/AboutMe'
import Projects from './sections/Projects'
import ContactMe from './sections/ContactMe'



function App() {


  return (
    <div className='relative min-h-screen overflow-hidden bg-deep-purple text-white pt-20'>
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.22),_transparent_42%),radial-gradient(circle_at_bottom,_rgba(168,85,247,0.18),_transparent_48%)]" />
        <div className="animated-stars absolute inset-0" />
        <div className="animated-stars animated-stars-fast absolute inset-0" />
        <div className="animated-dots absolute inset-0" />
      </div>
      <div className="relative z-10">
      <Hero />
      <AboutMe />
      <Projects />
      <ContactMe />
      </div>
    </div>
  )
}

export default App
