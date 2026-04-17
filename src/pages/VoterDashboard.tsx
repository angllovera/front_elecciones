import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getCandidates,
  getMyVote,
  voteCandidate,
} from '../services/authService';

interface Candidate {
  id: number;
  nombre: string;
  partido: string;
  fotoUrl: string | null;
  activo: boolean;
}

interface MyVoteResponse {
  hasVote: boolean;
  vote: {
    id: number;
    candidate: {
      id: number;
      nombre: string;
      partido: string;
      fotoUrl: string | null;
    };
    createdAt: string;
  } | null;
}

function VoterDashboard() {
  const navigate = useNavigate();

  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [myVote, setMyVote] = useState<MyVoteResponse | null>(null);
  const [loadingCandidates, setLoadingCandidates] = useState(true);
  const [loadingMyVote, setLoadingMyVote] = useState(true);
  const [loadingVote, setLoadingVote] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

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

  const loadMyVote = async () => {
    try {
      setLoadingMyVote(true);
      const token = getToken();
      const data = await getMyVote(token);
      setMyVote(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al obtener tu voto';
      setError(message);
    } finally {
      setLoadingMyVote(false);
    }
  };

  useEffect(() => {
    void loadCandidates();
    void loadMyVote();
  }, []);

  const handleVote = async (candidateId: number) => {
    const confirmed = window.confirm(
      '¿Estás seguro de emitir tu voto? Esta acción no se puede repetir.',
    );

    if (!confirmed) return;

    try {
      setLoadingVote(true);
      setError('');
      setMessage('');

      const token = getToken();
      const data = await voteCandidate(token, candidateId);

      setMessage(data.message);
      await loadMyVote();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al votar';
      setError(message);
    } finally {
      setLoadingVote(false);
    }
  };

  const hasVote = myVote?.hasVote ?? false;

  return (
    <div style={{ maxWidth: 1000, margin: '40px auto' }}>
      <h1>Panel del Votante</h1>

      <button onClick={handleLogout} style={{ marginBottom: 20 }}>
        Cerrar sesión
      </button>

      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <section style={{ marginBottom: 32 }}>
        <h2>Estado de tu voto</h2>

        {loadingMyVote ? (
          <p>Verificando tu voto...</p>
        ) : hasVote && myVote?.vote ? (
          <div
            style={{
              border: '1px solid #ccc',
              padding: 16,
              borderRadius: 8,
            }}
          >
            <p>
              <strong>Ya emitiste tu voto.</strong>
            </p>
            <p>
              Candidato elegido: <strong>{myVote.vote.candidate.nombre}</strong>
            </p>
            <p>
              Partido: <strong>{myVote.vote.candidate.partido}</strong>
            </p>
            <p>
              Fecha del voto:{' '}
              <strong>
                {new Date(myVote.vote.createdAt).toLocaleString()}
              </strong>
            </p>
          </div>
        ) : (
          <p>Aún no has emitido tu voto.</p>
        )}
      </section>

      <section>
        <h2>Candidatos</h2>

        {loadingCandidates ? (
          <p>Cargando candidatos...</p>
        ) : candidates.length === 0 ? (
          <p>No hay candidatos registrados.</p>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
            }}
          >
            {candidates.map((candidate) => (
              <div
                key={candidate.id}
                style={{
                  border: '1px solid #ccc',
                  borderRadius: 8,
                  padding: 16,
                }}
              >
                {candidate.fotoUrl ? (
                  <img
                    src={candidate.fotoUrl}
                    alt={candidate.nombre}
                    style={{
                      width: '100%',
                      height: 180,
                      objectFit: 'cover',
                      borderRadius: 8,
                      marginBottom: 12,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: 180,
                      borderRadius: 8,
                      marginBottom: 12,
                      border: '1px dashed #ccc',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    Sin foto
                  </div>
                )}

                <h3 style={{ marginTop: 0 }}>{candidate.nombre}</h3>
                <p>
                  <strong>Partido:</strong> {candidate.partido}
                </p>
                <p>
                  <strong>Estado:</strong> {candidate.activo ? 'Activo' : 'Inactivo'}
                </p>

                <button
                  onClick={() => handleVote(candidate.id)}
                  disabled={loadingVote || hasVote || !candidate.activo}
                >
                  {loadingVote
                    ? 'Procesando voto...'
                    : hasVote
                    ? 'Ya votaste'
                    : !candidate.activo
                    ? 'No disponible'
                    : 'Votar'}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default VoterDashboard;