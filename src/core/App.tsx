import { Header } from './layout/Header'
import { Hero } from '../features/home/Hero'
import { Experience } from '../features/experience/Experience'
import { Projects } from '../features/projects/Projects'

export function App() {
  return <><Header /><main id="main" tabIndex={-1}><Hero /><Experience /><Projects /></main></>
}
