import { Routes, Route, Navigate } from "react-router-dom";
import { Home } from "./pages/Home";
import { ProtectedRoute } from "./components/common/ProtectedRoute/ProtectedRoute";
import { PlatformShell } from "./features/dashboard/components/PlatformShell";
import { PlatformDashboard } from "./features/dashboard/pages/PlatformDashboard";
import { PlatformProfile } from "./features/dashboard/pages/PlatformProfile";
import { PlatformAdmin } from "./features/dashboard/pages/PlatformAdmin";
import { PlatformSupport } from "./features/dashboard/pages/PlatformSupport";
import { PlatformExplore } from "./features/dashboard/pages/PlatformExplore";
import { PlatformOperations } from "./features/dashboard/pages/PlatformOperations";
import { PlatformAnalytics } from "./features/dashboard/pages/PlatformAnalytics";
import { PlatformSettings } from "./features/dashboard/pages/PlatformSettings";
import { PlatformNotifications } from "./features/dashboard/pages/PlatformNotifications";
import { PlatformMessages } from "./features/dashboard/pages/PlatformMessages";
import { PlatformMessageDetail } from "./features/dashboard/pages/PlatformMessageDetail";
import { PlatformCalendar } from "./features/dashboard/pages/PlatformCalendar";
import { PlatformReports } from "./features/dashboard/pages/PlatformReports";
import { LoginPage } from "./features/auth/pages/LoginPage";
import { RegisterPage } from "./features/auth/pages/RegisterPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registro" element={<RegisterPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/app" element={<PlatformShell />}>
          <Route index element={<PlatformDashboard />} />
          <Route path="perfil" element={<PlatformProfile />} />
          <Route path="explorar" element={<PlatformExplore />} />
          <Route path="operaciones" element={<PlatformOperations />} />
          <Route path="analiticas" element={<PlatformAnalytics />} />
          <Route path="notificaciones" element={<PlatformNotifications />} />
          <Route path="mensajes" element={<PlatformMessages />} />
          <Route path="mensajes/:id" element={<PlatformMessageDetail />} />
          <Route path="calendario" element={<PlatformCalendar />} />
          <Route path="reportes" element={<PlatformReports />} />
          <Route path="configuracion" element={<PlatformSettings />} />
          <Route path="administracion" element={<PlatformAdmin />} />
          <Route path="soporte" element={<PlatformSupport />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
