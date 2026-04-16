import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createVoter, getVoters } from '../services/authService';

interface Voter {
  id: number;
  nombres: string;
  apellidos: string;
  carnet: string;
  fechaNacimiento: string;
  role: 'votante';
  activo: boolean;
}

function AdminDashboard() {
  const navigate = useNavigate();

  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [carnet, setCarnet] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [voters, setVoters] = useState<Voter[]>([]);
  const [loadingVoters, setLoadingVoters] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/', { replace: true });
  };

  const loadVoters = async () => {
    try {
      setLoadingVoters(true);
      const token = localStorage.getItem('token');

      if (!token) {
        throw new Error('No hay sesión activa');
      }

      const data = await getVoters(token);
      setVoters(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al cargar votantes';
      setError(message);
    } finally {
      setLoadingVoters(false);
    }
  };

  useEffect(() => {
    void loadVoters();
  }, []);

  const handleCreateVoter = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      if (!token) {
        throw new Error('No hay sesión activa');
      }

      const data = await createVoter(token, {
        nombres,
        apellidos,
        carnet,
        fechaNacimiento,
      });

      setMessage(data.message);
      setNombres('');
      setApellidos('');
      setCarnet('');
      setFechaNacimiento('');
      await loadVoters();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error inesperado';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: '40px auto' }}>
      <h1>Panel del Administrador</h1>

      <button onClick={handleLogout} style={{ marginBottom: 20 }}>
        Cerrar sesión
      </button>

      <h2>Registrar votante</h2>

      <form onSubmit={handleCreateVoter} style={{ marginBottom: 32 }}>
        <div style={{ marginBottom: 12 }}>
          <label>Nombres</label>
          <input
            type="text"
            value={nombres}
            onChange={(e) => setNombres(e.target.value)}
            style={{ display: 'block', width: '100%' }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Apellidos</label>
          <input
            type="text"
            value={apellidos}
            onChange={(e) => setApellidos(e.target.value)}
            style={{ display: 'block', width: '100%' }}
          />
        </div>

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

        {message && <p style={{ color: 'green' }}>{message}</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Registrando...' : 'Registrar votante'}
        </button>
      </form>

      <h2>Lista de votantes</h2>

      {loadingVoters ? (
        <p>Cargando votantes...</p>
      ) : voters.length === 0 ? (
        <p>No hay votantes registrados.</p>
      ) : (
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
          }}
        >
          <thead>
            <tr>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>ID</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Nombres</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Apellidos</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Carnet</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Nacimiento</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Activo</th>
            </tr>
          </thead>
          <tbody>
            {voters.map((voter) => (
              <tr key={voter.id}>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>{voter.id}</td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>{voter.nombres}</td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>{voter.apellidos}</td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>{voter.carnet}</td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>{voter.fechaNacimiento}</td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>
                  {voter.activo ? 'Sí' : 'No'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminDashboard;