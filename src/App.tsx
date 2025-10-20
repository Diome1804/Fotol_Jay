import { Routes, Route, Navigate } from "react-router-dom"
import { useAuthStore } from "./store/auth-store"
import { AuthGuard } from "./components/auth/auth-guard"
import { RoleGuard } from "./components/auth/role-guard"

// Auth pages
import LoginPage from "./pages/auth/login"
import RegisterPage from "./pages/auth/register"

// Main pages 
import HomePage from "./pages/home"
import ProductDetailPage from "./pages/products/detail"
import AddProductPage from "./pages/products/add"
import EditProductPage from "./pages/products/edit"
import MyProductsPage from "./pages/products/my-products"
import NotificationsPage from "./pages/notifications"
import ModerationPage from "./pages/moderation"
import AdminPage from "./pages/admin"

// Layout
import MainLayout from "./components/layout/main-layout"
import PublicLayout from "./components/layout/public-layout"

function App() {
  const { isAuthenticated } = useAuthStore()

  return (
    <Routes>
      {/* Public routes */}
      <Route
        element={<PublicLayout />}
      >
        <Route path="/login" element={isAuthenticated ? <Navigate to="/home" /> : <LoginPage />} />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/home" /> : <RegisterPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
      </Route>

      {/* Protected routes */}
      <Route
        element={
          <AuthGuard>
            <MainLayout />
          </AuthGuard>
        }
      >
        <Route path="/products/add" element={<AddProductPage />} />
        <Route path="/products/:id/edit" element={<EditProductPage />} />
        <Route path="/products/my" element={<MyProductsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />

        {/* Moderator/Admin routes */}
        <Route
          path="/moderation"
          element={
            <RoleGuard allowedRoles={["MODERATOR", "ADMIN"]}>
              <ModerationPage />
            </RoleGuard>
          }
        />

        {/* Admin only routes */}
        <Route
          path="/admin"
          element={
            <RoleGuard allowedRoles={["ADMIN"]}>
              <AdminPage />
            </RoleGuard>
          }
        />
      </Route>

      {/* Redirect root to home */}
      <Route path="/" element={<Navigate to="/home" />} />

      {/* 404 */}
      <Route path="*" element={<Navigate to="/home" />} />
    </Routes>
  )
}

export default App
