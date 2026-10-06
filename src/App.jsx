import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'

// Inner pages load on demand to keep the first visit fast.
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const DoctorPage = lazy(() => import('./pages/DoctorPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const SpecialistsPage = lazy(() => import('./pages/SpecialistsPage'))

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServiceDetailPage />} />
        <Route path="specialists" element={<SpecialistsPage />} />
        <Route path="specialists/:slug" element={<DoctorPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
