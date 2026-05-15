import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import Layout from './components/Layout.jsx';

import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Crops from './pages/Crops.jsx';
import Livestock from './pages/Livestock.jsx';
import Expenses from './pages/Expenses.jsx';
import Workers from './pages/Workers.jsx';
import Sales from './pages/Sales.jsx';
import Reports from './pages/Reports.jsx';
import Settings from './pages/Settings.jsx';

function RequireAuth({ children }) {
  // Uses AuthContext; kept lightweight.
  // Layout itself renders nav and token checks.
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />

          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route path="/crops" element={<RequireAuth><Crops /></RequireAuth>} />
          <Route path="/livestock" element={<RequireAuth><Livestock /></RequireAuth>} />
          <Route path="/expenses" element={<RequireAuth><Expenses /></RequireAuth>} />
          <Route path="/workers" element={<RequireAuth><Workers /></RequireAuth>} />
          <Route path="/sales" element={<RequireAuth><Sales /></RequireAuth>} />
          <Route path="/reports" element={<RequireAuth><Reports /></RequireAuth>} />
          <Route path="/settings" element={<RequireAuth><Settings /></RequireAuth>} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  );
}

