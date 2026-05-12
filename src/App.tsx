import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'


import ProtectedRoute from './shared/router/ProtectedRoute'
import LoginPage from './features/auth/pages/Login'
import RegisterPage from './features/auth/pages/Register'
import MainLayout from './layout/MainLayout'
import DashboardPage from './pages/Dashboard'
import ProfilePage from './pages/Profile'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<HomePage />} />

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          <Route
            path="/profile"
            element={<ProfilePage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}