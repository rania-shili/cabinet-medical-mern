import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';
import { useTheme } from '../context/ThemeContext';
import { resources } from '../resources';

export default function Navbar() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav>
      {resources.map((r) => <NavLink key={r.path} to={`/${r.path}`}>{r.title}</NavLink>)}
      <span className="spacer">{user.name} ({user.role})</span>
      <button onClick={toggleTheme}>{theme === 'light' ? 'Mode sombre' : 'Mode clair'}</button>
      <button onClick={() => dispatch(logout())}>Déconnexion</button>
    </nav>
  );
}
