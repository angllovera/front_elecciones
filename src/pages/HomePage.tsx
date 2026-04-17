import { Link } from 'react-router-dom';
import '../styles/auth.css';

function HomePage() {
  return (
    <div className="auth-shell">
      <div className="auth-hero">
        <div className="auth-hero__content">
          <span className="auth-badge">Sistema Electoral</span>
          <h1>Plataforma de votación segura y moderna</h1>
          <p>
            Accede al sistema según tu perfil. Los administradores gestionan el
            proceso electoral y los votantes emiten su voto de manera segura.
          </p>
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-card auth-card--wide">
          <h2>Selecciona tu acceso</h2>
          <p className="auth-muted">
            Ingresa al módulo correspondiente según tu rol dentro del sistema.
          </p>

          <div className="access-grid">
            <Link to="/login/admin" className="access-card">
              <div className="access-card__icon admin">AD</div>
              <h3>Administrador</h3>
              <p>Gestiona votantes, candidatos, resultados y configuración.</p>
              <span>Ir al acceso administrativo</span>
            </Link>

            <Link to="/login/votante" className="access-card">
              <div className="access-card__icon voter">VT</div>
              <h3>Votante</h3>
              <p>Consulta candidatos y emite tu voto dentro del proceso electoral.</p>
              <span>Ir al acceso de votante</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;