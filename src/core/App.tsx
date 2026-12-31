import { Header } from './layout/Header'
import { Hero } from '../features/home/Hero'
import { Experience } from '../features/experience/Experience'
import { Projects } from '../features/projects/Projects'
import { About } from '../features/about/About'
import { Contact } from '../features/contact/Contact'
import { Footer } from './layout/Footer'

export function App() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
