import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  createCandidate,
  createVoter,
  getCandidates,
  getResults,
  getVoters,
} from '../services/authService';

interface Voter {
  id: number;
  nombres: string;
  apellidos: string;
  carnet: string;
  fechaNacimiento: string;
  role: 'votante';
  activo: boolean;
}

interface Candidate {
  id: number;
  nombre: string;
  partido: string;
  fotoUrl: string | null;
  activo: boolean;
}

interface VoteResult {
  candidateId: number;
  nombre: string;
  partido: string;
  totalVotes: number;
}

function AdminDashboard() {
  const navigate = useNavigate();

  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [carnet, setCarnet] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');

  const [candidateNombre, setCandidateNombre] = useState('');
  const [candidatePartido, setCandidatePartido] = useState('');
  const [candidateFotoUrl, setCandidateFotoUrl] = useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [voters, setVoters] = useState<Voter[]>([]);
  const [loadingVoters, setLoadingVoters] = useState(true);

  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loadingCandidates, setLoadingCandidates] = useState(true);

  const [results, setResults] = useState<VoteResult[]>([]);
  const [loadingResults, setLoadingResults] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/', { replace: true });
  };

  const getToken = () => {
    const token = localStorage.getItem('token');

    if (!token) {
      throw new Error('No hay sesión activa');
    }

    return token;
  };

  const loadVoters = async () => {
    try {
      setLoadingVoters(true);
      const token = getToken();
      const data = await getVoters(token);
      setVoters(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al cargar votantes';
      setError(message);
    } finally {
      setLoadingVoters(false);
    }
  };

  const loadCandidates = async () => {
    try {
      setLoadingCandidates(true);
      const token = getToken();
      const data = await getCandidates(token);
      setCandidates(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al cargar candidatos';
      setError(message);
    } finally {
      setLoadingCandidates(false);
    }
  };

  const loadResults = async () => {
    try {
      setLoadingResults(true);
      const token = getToken();
      const data = await getResults(token);
      setResults(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al cargar resultados';
      setError(message);
    } finally {
      setLoadingResults(false);
    }
  };

  useEffect(() => {
    void loadVoters();
    void loadCandidates();
    void loadResults();
  }, []);

  const handleCreateVoter = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const token = getToken();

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

  const handleCreateCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const token = getToken();

      const data = await createCandidate(token, {
        nombre: candidateNombre,
        partido: candidatePartido,
        fotoUrl: candidateFotoUrl || undefined,
      });

      setMessage(data.message);
      setCandidateNombre('');
      setCandidatePartido('');
      setCandidateFotoUrl('');
      await loadCandidates();
      await loadResults();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error inesperado';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 1000, margin: '40px auto' }}>
      <h1>Panel del Administrador</h1>

      <button onClick={handleLogout} style={{ marginBottom: 20 }}>
        Cerrar sesión
      </button>

      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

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
            marginBottom: 32,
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
                <td style={{ border: '1px solid #ccc', padding: 8 }}>
                  {voter.fechaNacimiento}
                </td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>
                  {voter.activo ? 'Sí' : 'No'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2>Registrar candidato</h2>

      <form onSubmit={handleCreateCandidate} style={{ marginBottom: 32 }}>
        <div style={{ marginBottom: 12 }}>
          <label>Nombre del candidato</label>
          <input
            type="text"
            value={candidateNombre}
            onChange={(e) => setCandidateNombre(e.target.value)}
            style={{ display: 'block', width: '100%' }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Partido</label>
          <input
            type="text"
            value={candidatePartido}
            onChange={(e) => setCandidatePartido(e.target.value)}
            style={{ display: 'block', width: '100%' }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>URL de foto</label>
          <input
            type="text"
            value={candidateFotoUrl}
            onChange={(e) => setCandidateFotoUrl(e.target.value)}
            style={{ display: 'block', width: '100%' }}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Registrando...' : 'Registrar candidato'}
        </button>
      </form>

      <h2>Lista de candidatos</h2>

      {loadingCandidates ? (
        <p>Cargando candidatos...</p>
      ) : candidates.length === 0 ? (
        <p>No hay candidatos registrados.</p>
      ) : (
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginBottom: 32,
          }}
        >
          <thead>
            <tr>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>ID</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Nombre</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Partido</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Foto</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Activo</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr key={candidate.id}>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>{candidate.id}</td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>{candidate.nombre}</td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>{candidate.partido}</td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>
                  {candidate.fotoUrl ? (
                    <a href={candidate.fotoUrl} target="_blank" rel="noreferrer">
                      Ver foto
                    </a>
                  ) : (
                    'Sin foto'
                  )}
                </td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>
                  {candidate.activo ? 'Sí' : 'No'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2>Resultados</h2>

      {loadingResults ? (
        <p>Cargando resultados...</p>
      ) : results.length === 0 ? (
        <p>Aún no hay votos registrados.</p>
      ) : (
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginBottom: 32,
          }}
        >
          <thead>
            <tr>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>ID Candidato</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Nombre</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Partido</th>
              <th style={{ border: '1px solid #ccc', padding: 8 }}>Total votos</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result.candidateId}>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>
                  {result.candidateId}
                </td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>{result.nombre}</td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>{result.partido}</td>
                <td style={{ border: '1px solid #ccc', padding: 8 }}>
                  {result.totalVotes}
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