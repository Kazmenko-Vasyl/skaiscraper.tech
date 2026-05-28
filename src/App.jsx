import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Team from './components/Team.jsx'
import Services from './components/Services.jsx'
import Why from './components/Why.jsx'
import Process from './components/Process.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Team />
        <Services />
        <Why />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
