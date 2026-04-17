import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  createCandidate,
  createVoter,
  getCandidates,
  getResults,
  getVoters,
} from '../services/authService';
import '../styles/admin-dashboard.css';
import AdminHeader from '../components/admin/AdminHeader';
import AdminSidebar from '../components/admin/AdminSidebar';
import DashboardSummary from '../components/admin/DashboardSummary';
import VotersModule from '../components/admin/VotersModule';
import CandidatesModule from '../components/admin/CandidatesModule';
import ResultsModule from '../components/admin/ResultsModule';

export interface Voter {
  id: number;
  nombres: string;
  apellidos: string;
  carnet: string;
  fechaNacimiento: string;
  role: 'votante';
  activo: boolean;
}

export interface Candidate {
  id: number;
  nombre: string;
  partido: string;
  fotoUrl: string | null;
  activo: boolean;
}

export interface VoteResult {
  candidateId: number;
  nombre: string;
  partido: string;
  totalVotes: number;
}

type AdminSection = 'resumen' | 'votantes' | 'candidatos' | 'resultados';

function AdminDashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState<AdminSection>('resumen');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [loadingAction, setLoadingAction] = useState(false);
  const [loadingVoters, setLoadingVoters] = useState(true);
  const [loadingCandidates, setLoadingCandidates] = useState(true);
  const [loadingResults, setLoadingResults] = useState(true);

  const [voters, setVoters] = useState<Voter[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [results, setResults] = useState<VoteResult[]>([]);

  const getToken = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No hay sesión activa');
    }
    return token;
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/', { replace: true });
  };

  const loadVoters = async () => {
    try {
      setLoadingVoters(true);
      const token = getToken();
      const data = await getVoters(token);
      setVoters(data);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Error al cargar votantes';
      setError(msg);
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
      const msg =
        err instanceof Error ? err.message : 'Error al cargar candidatos';
      setError(msg);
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
      const msg =
        err instanceof Error ? err.message : 'Error al cargar resultados';
      setError(msg);
    } finally {
      setLoadingResults(false);
    }
  };

  useEffect(() => {
    void loadVoters();
    void loadCandidates();
    void loadResults();
  }, []);

  const handleCreateVoter = async (payload: {
    nombres: string;
    apellidos: string;
    carnet: string;
    fechaNacimiento: string;
  }) => {
    try {
      setLoadingAction(true);
      setError('');
      setMessage('');

      const token = getToken();
      const data = await createVoter(token, payload);

      setMessage(data.message);
      await loadVoters();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al registrar votante';
      setError(msg);
    } finally {
      setLoadingAction(false);
    }
  };

  const handleCreateCandidate = async (payload: {
    nombre: string;
    partido: string;
    fotoUrl?: string;
  }) => {
    try {
      setLoadingAction(true);
      setError('');
      setMessage('');

      const token = getToken();
      const data = await createCandidate(token, payload);

      setMessage(data.message);
      await loadCandidates();
      await loadResults();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al registrar candidato';
      setError(msg);
    } finally {
      setLoadingAction(false);
    }
  };

  const totalVotes = useMemo(
    () => results.reduce((acc, item) => acc + item.totalVotes, 0),
    [results],
  );

  const activeCandidates = useMemo(
    () => candidates.filter((candidate) => candidate.activo).length,
    [candidates],
  );

  return (
    <div className="admin-shell">
      <AdminSidebar
        activeSection={activeSection}
        onChangeSection={setActiveSection}
        onLogout={handleLogout}
      />

      <main className="admin-main">
        <AdminHeader
          title="Panel administrativo"
          subtitle="Gestiona votantes, candidatos y resultados del proceso electoral."
        />

        {(message || error) && (
          <div className="admin-alerts">
            {message && <div className="alert success">{message}</div>}
            {error && <div className="alert error">{error}</div>}
          </div>
        )}

        {activeSection === 'resumen' && (
          <div className="admin-content">
            <DashboardSummary
              totalVoters={voters.length}
              totalCandidates={candidates.length}
              activeCandidates={activeCandidates}
              totalVotes={totalVotes}
              loading={loadingVoters || loadingCandidates || loadingResults}
            />
          </div>
        )}

        {activeSection === 'votantes' && (
          <div className="admin-content">
            <VotersModule
              voters={voters}
              loading={loadingVoters}
              loadingAction={loadingAction}
              onCreateVoter={handleCreateVoter}
            />
          </div>
        )}

        {activeSection === 'candidatos' && (
          <div className="admin-content">
            <CandidatesModule
              candidates={candidates}
              loading={loadingCandidates}
              loadingAction={loadingAction}
              onCreateCandidate={handleCreateCandidate}
            />
          </div>
        )}

        {activeSection === 'resultados' && (
          <div className="admin-content">
            <ResultsModule
              results={results}
              loading={loadingResults}
              totalVotes={totalVotes}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;