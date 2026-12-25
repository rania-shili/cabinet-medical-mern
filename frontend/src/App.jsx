import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import ResourcePage from './pages/ResourcePage';
import { resources } from './resources';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        {resources.map((r) => (
          <Route key={r.path} path={r.path} element={<ResourcePage key={r.path} r={r} />} />
        ))}
      </Route>
      <Route path="*" element={<Navigate to="/patients" replace />} />
    </Routes>
  );
}
