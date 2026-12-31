import { Header } from './layout/Header'
import { Hero } from '../features/home/Hero'

export function App() {
  return <><Header /><main id="main" tabIndex={-1}><Hero /></main></>
}
