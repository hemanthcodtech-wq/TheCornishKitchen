import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { MobileActionBar } from './MobileActionBar'
import { ScrollProgressBar } from '../animations/ScrollProgressBar'
import { useScrollRestore } from '../../hooks/useScrollRestore'

export function Layout() {
  useScrollRestore()

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EE] text-[#30241E]">
      <ScrollProgressBar />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#38241C] focus:text-[#FFF8EE]"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <MobileActionBar />
    </div>
  )
}
