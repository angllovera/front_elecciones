import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginAdmin } from '../services/authService';
import '../styles/auth.css';

function AdminLoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userJson = localStorage.getItem('user');

    if (!token || !userJson) return;

    const user = JSON.parse(userJson) as { role: 'admin' | 'votante' };

    if (user.role === 'admin') {
      navigate('/admin', { replace: true });
    } else {
      navigate('/votante', { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await loginAdmin(email, password);

      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));

      navigate('/admin', { replace: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error inesperado';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-hero auth-hero--admin">
        <div className="auth-hero__content">
          <span className="auth-badge">Acceso administrativo</span>
          <h1>Control central del proceso electoral</h1>
          <p>
            Gestiona votantes, candidatos y resultados desde una interfaz segura,
            estructurada y preparada para la administración del sistema.
          </p>

          <div className="hero-feature-list">
            <div className="hero-feature-card">
              <strong>Gestión de votantes</strong>
              <span>Registro y control de acceso al sistema.</span>
            </div>

            <div className="hero-feature-card">
              <strong>Administración de candidatos</strong>
              <span>Organiza las opciones disponibles en la elección.</span>
            </div>

            <div className="hero-feature-card">
              <strong>Supervisión de resultados</strong>
              <span>Consulta el avance del proceso electoral.</span>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-card auth-card--split">
          <div className="auth-card__main">
            <div className="auth-card__top">
              <h2>Iniciar sesión</h2>
              <p className="auth-muted">Administrador</p>
            </div>

            <form className="auth-form" onSubmit={handleLogin}>
              <div className="auth-field">
                <label>Correo electrónico</label>
                <input
                  type="email"
                  placeholder="admin@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="auth-field">
                <label>Contraseña</label>
                <input
                  type="password"
                  placeholder="Ingresa tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {error && <div className="auth-error">{error}</div>}

              <button type="submit" className="auth-btn auth-btn--admin" disabled={loading}>
                {loading ? 'Ingresando...' : 'Ingresar como administrador'}
              </button>
            </form>

            <div className="auth-footer-links">
              <Link to="/">Volver al inicio</Link>
              <Link to="/login/votante">Ir al acceso de votante</Link>
            </div>
          </div>

          <div className="auth-card__side">
            <h3>Seguridad del acceso</h3>
            <ul className="info-list">
              <li>Solo personal autorizado debe ingresar al panel administrativo.</li>
              <li>Las sesiones se validan mediante autenticación con token JWT.</li>
              <li>Desde este panel se controla el registro de votantes y candidatos.</li>
            </ul>

            <div className="auth-mini-box admin-box">
              <span>Rol detectado</span>
              <strong>Administrador</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLoginPage;