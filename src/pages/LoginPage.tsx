import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin, loginVoter } from '../services/authService';
import type { UserRole } from '../types/auth';

function LoginPage() {
  const navigate = useNavigate();

  const [role, setRole] = useState<UserRole>('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [carnet, setCarnet] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userJson = localStorage.getItem('user');

    if (!token || !userJson) return;

    const user = JSON.parse(userJson) as { role: UserRole };

    if (user.role === 'admin') {
      navigate('/admin', { replace: true });
    } else if (user.role === 'votante') {
      navigate('/votante', { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let data;

      if (role === 'admin') {
        data = await loginAdmin(email, password);
      } else {
        data = await loginVoter(carnet, fechaNacimiento);
      }

      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));

      if (data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/votante');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error inesperado';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto' }}>
      <h1>Iniciar sesión</h1>

      <div style={{ marginBottom: 16 }}>
        <button type="button" onClick={() => setRole('admin')}>
          Admin
        </button>
        <button type="button" onClick={() => setRole('votante')} style={{ marginLeft: 8 }}>
          Votante
        </button>
      </div>

      <form onSubmit={handleLogin}>
        {role === 'admin' ? (
          <>
            <div style={{ marginBottom: 12 }}>
              <label>Correo</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ display: 'block', width: '100%' }}
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <label>Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ display: 'block', width: '100%' }}
              />
            </div>
          </>
        ) : (
          <>
            <div style={{ marginBottom: 12 }}>
              <label>Carnet</label>
              <input
                type="text"
                value={carnet}
                onChange={(e) => setCarnet(e.target.value)}
                style={{ display: 'block', width: '100%' }}
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <label>Fecha de nacimiento</label>
              <input
                type="date"
                value={fechaNacimiento}
                onChange={(e) => setFechaNacimiento(e.target.value)}
                style={{ display: 'block', width: '100%' }}
              />
            </div>
          </>
        )}

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;