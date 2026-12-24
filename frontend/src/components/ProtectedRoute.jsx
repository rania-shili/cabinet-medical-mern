import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from './Navbar';

export default function ProtectedRoute() {
  const user = useSelector((s) => s.auth.user);
  if (!user) return <Navigate to="/login" replace />;
  return (
    <>
      <Navbar />
      <main><Outlet /></main>
    </>
  );
}
