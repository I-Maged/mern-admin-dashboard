import { Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { LoginPage } from "@/features/auth/LoginPage";
import { RegisterPage } from "@/features/auth/RegisterPage";
import { DashboardPage } from "@/features/analytics/DashboardPage";
import { UserList } from "@/features/users/UserList";
import { UserForm } from "@/features/users/UserForm";
import { ContentList } from "@/features/content/ContentList";
import { ContentForm } from "@/features/content/ContentForm";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route element={<ProtectedRoute requiredPermission="manage_users" />}>
            <Route path="/users" element={<UserList />} />
            <Route path="/users/new" element={<UserForm />} />
            <Route path="/users/:id/edit" element={<UserForm />} />
          </Route>
          <Route element={<ProtectedRoute requiredPermission="manage_content" />}>
            <Route path="/content" element={<ContentList />} />
            <Route path="/content/new" element={<ContentForm />} />
            <Route path="/content/:id/edit" element={<ContentForm />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
