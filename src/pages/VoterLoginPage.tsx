import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginVoter } from '../services/authService';
import '../styles/auth.css';

function VoterLoginPage() {
  const navigate = useNavigate();

  const [carnet, setCarnet] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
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
      const data = await loginVoter(carnet, fechaNacimiento);

      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));

      navigate('/votante', { replace: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error inesperado';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-hero auth-hero--voter">
        <div className="auth-hero__content">
          <span className="auth-badge">Acceso de votante</span>
          <h1>Participa en la elección de forma segura</h1>
          <p>
            Ingresa con tus datos habilitados por el administrador y emite tu voto
            dentro del proceso electoral.
          </p>

          <div className="hero-feature-list">
            <div className="hero-feature-card">
              <strong>Acceso simple</strong>
              <span>Ingresa con tu carnet y fecha de nacimiento.</span>
            </div>

            <div className="hero-feature-card">
              <strong>Proceso guiado</strong>
              <span>Consulta candidatos y selecciona tu opción.</span>
            </div>

            <div className="hero-feature-card">
              <strong>Emisión única</strong>
              <span>El sistema impide duplicar el voto.</span>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-card auth-card--split">
          <div className="auth-card__main">
            <div className="auth-card__top">
              <h2>Iniciar sesión</h2>
              <p className="auth-muted">Votante</p>
            </div>

            <form className="auth-form" onSubmit={handleLogin}>
              <div className="auth-field">
                <label>Número de carnet</label>
                <input
                  type="text"
                  placeholder="Ingresa tu carnet"
                  value={carnet}
                  onChange={(e) => setCarnet(e.target.value)}
                />
              </div>

              <div className="auth-field">
                <label>Fecha de nacimiento</label>
                <input
                  type="date"
                  value={fechaNacimiento}
                  onChange={(e) => setFechaNacimiento(e.target.value)}
                />
              </div>

              {error && <div className="auth-error">{error}</div>}

              <button type="submit" className="auth-btn auth-btn--voter" disabled={loading}>
                {loading ? 'Ingresando...' : 'Ingresar como votante'}
              </button>
            </form>

            <div className="auth-footer-links">
              <Link to="/">Volver al inicio</Link>
              <Link to="/login/admin">Ir al acceso administrativo</Link>
            </div>
          </div>

          <div className="auth-card__side">
            <h3>Antes de ingresar</h3>
            <ul className="info-list">
              <li>Tu registro debe haber sido cargado previamente por el administrador.</li>
              <li>Debes ingresar correctamente tu número de carnet.</li>
              <li>La fecha de nacimiento debe coincidir con la registrada en el sistema.</li>
            </ul>

            <div className="auth-mini-box voter-box">
              <span>Rol detectado</span>
              <strong>Votante</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VoterLoginPage;