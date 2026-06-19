import { Route, Routes } from 'react-router-dom'
import LandingPage from '../pages/LandingPage'
import ProveedoresPage from '../pages/ProveedoresPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/proveedores" element={<ProveedoresPage />} />
    </Routes>
  )
}
