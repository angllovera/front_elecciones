import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getCandidates,
  getMyVote,
  voteCandidate,
} from '../services/authService';
import '../styles/voter-dashboard.css';
import VoterHeader from '../components/voter/VoterHeader';
import VoterSidebar from '../components/voter/VoterSidebar';
import VoteStatusCard from '../components/voter/VoteStatusCard';
import CandidatesVotingModule from '../components/voter/CandidatesVotingModule';

export interface Candidate {
  id: number;
  nombre: string;
  partido: string;
  fotoUrl: string | null;
  activo: boolean;
}

export interface MyVoteResponse {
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

type VoterSection = 'estado' | 'candidatos';

function VoterDashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState<VoterSection>('estado');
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
      const msg =
        err instanceof Error ? err.message : 'Error al cargar candidatos';
      setError(msg);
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
      const msg =
        err instanceof Error ? err.message : 'Error al obtener tu voto';
      setError(msg);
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
      setActiveSection('estado');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al votar';
      setError(msg);
    } finally {
      setLoadingVote(false);
    }
  };

  return (
    <div className="voter-shell">
      <VoterSidebar
        activeSection={activeSection}
        onChangeSection={setActiveSection}
        onLogout={handleLogout}
      />

      <main className="voter-main">
        <VoterHeader
          title="Panel del votante"
          subtitle="Consulta tu estado de votación y emite tu voto de manera segura."
        />

        {(message || error) && (
          <div className="voter-alerts">
            {message && <div className="voter-alert voter-alert--success">{message}</div>}
            {error && <div className="voter-alert voter-alert--error">{error}</div>}
          </div>
        )}

        <div className="voter-content">
          {activeSection === 'estado' && (
            <VoteStatusCard myVote={myVote} loading={loadingMyVote} />
          )}

          {activeSection === 'candidatos' && (
            <CandidatesVotingModule
              candidates={candidates}
              loadingCandidates={loadingCandidates}
              loadingVote={loadingVote}
              myVote={myVote}
              onVote={handleVote}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default VoterDashboard;