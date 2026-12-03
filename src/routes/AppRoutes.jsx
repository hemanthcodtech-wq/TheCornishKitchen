import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Layout } from '../components/layout/Layout'

const Home = lazy(() => import('../pages/Home'))
const Menu = lazy(() => import('../pages/Menu'))
const BakeryMenu = lazy(() => import('../pages/BakeryMenu'))
const CafeMenu = lazy(() => import('../pages/CafeMenu'))
const MenuCategory = lazy(() => import('../pages/MenuCategory'))
const About = lazy(() => import('../pages/About'))
const Services = lazy(() => import('../pages/Services'))
const ServiceDetails = lazy(() => import('../pages/ServiceDetails'))
const Takeaway = lazy(() => import('../pages/Takeaway'))
const Gallery = lazy(() => import('../pages/Gallery'))
const FindUs = lazy(() => import('../pages/FindUs'))
const Contact = lazy(() => import('../pages/Contact'))
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy'))
const TermsConditions = lazy(() => import('../pages/TermsConditions'))
const NotFound = lazy(() => import('../pages/NotFound'))

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-[70vh] flex items-center justify-center bg-[#FFF8EE] text-[#795548]"
      role="status"
      aria-label="Loading page"
    >
      <div className="w-8 h-8 rounded-full border-2 border-[#E8D8C3] border-t-[#795548] animate-spin" />
    </div>
  )
}

export function AppRoutes() {
  const location = useLocation()

  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/menu/bakery" element={<BakeryMenu />} />
            <Route path="/menu/cafe" element={<CafeMenu />} />
            <Route path="/menu/breakfast" element={<MenuCategory group="breakfast" />} />
            <Route path="/menu/lunch" element={<MenuCategory group="lunch" />} />
            <Route path="/menu/drinks" element={<MenuCategory group="drinks" />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetails />} />
            <Route path="/takeaway" element={<Takeaway />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/find-us" element={<FindUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsConditions />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </Suspense>
  )
}
