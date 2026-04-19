import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createCandidate,
  createVoter,
  getBlockchainChain,
  getCandidates,
  getResults,
  getVoters,
  tamperBlock,
  validateBlockchain,
} from "../services/authService";
import "../styles/admin-dashboard.css";
import AdminHeader from "../components/admin/AdminHeader";
import AdminSidebar from "../components/admin/AdminSidebar";
import BlockchainModule from "../components/admin/BlockchainModule";
import CandidatesModule from "../components/admin/CandidatesModule";
import DashboardSummary from "../components/admin/DashboardSummary";
import ResultsModule from "../components/admin/ResultsModule";
import VotersModule from "../components/admin/VotersModule";

export interface Voter {
  id: number;
  nombres: string;
  apellidos: string;
  carnet: string;
  fechaNacimiento: string;
  role: "votante";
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

export interface BlockItem {
  id: number;
  index: number;
  timestamp: string;
  data: string;
  previousHash: string;
  hash: string;
  nonce: number;
  difficulty: number;
  createdAt: string;
}

export interface BlockchainValidation {
  valid: boolean;
  message: string;
}

type AdminSection =
  | "resumen"
  | "votantes"
  | "candidatos"
  | "resultados"
  | "blockchain";

function AdminDashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState<AdminSection>("resumen");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [loadingAction, setLoadingAction] = useState(false);
  const [loadingVoters, setLoadingVoters] = useState(true);
  const [loadingCandidates, setLoadingCandidates] = useState(true);
  const [loadingResults, setLoadingResults] = useState(true);
  const [loadingBlockchain, setLoadingBlockchain] = useState(true);

  const [voters, setVoters] = useState<Voter[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [results, setResults] = useState<VoteResult[]>([]);
  const [blocks, setBlocks] = useState<BlockItem[]>([]);
  const [blockchainValidation, setBlockchainValidation] =
    useState<BlockchainValidation | null>(null);

  const getToken = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No hay sesión activa");
    }
    return token;
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  const loadVoters = async () => {
    try {
      setLoadingVoters(true);
      const token = getToken();
      const data = await getVoters(token);
      setVoters(data);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Error al cargar votantes";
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
        err instanceof Error ? err.message : "Error al cargar candidatos";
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
        err instanceof Error ? err.message : "Error al cargar resultados";
      setError(msg);
    } finally {
      setLoadingResults(false);
    }
  };

  const loadBlockchain = async () => {
    try {
      setLoadingBlockchain(true);
      const token = getToken();

      const [chainData, validationData] = await Promise.all([
        getBlockchainChain(token),
        validateBlockchain(token),
      ]);

      setBlocks(chainData);
      setBlockchainValidation(validationData);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Error al cargar blockchain";
      setError(msg);
    } finally {
      setLoadingBlockchain(false);
    }
  };

  const handleTamperBlock = async (blockId: number) => {
    try {
      setLoadingAction(true);
      setError("");
      setMessage("");

      const token = getToken();

      const data = await tamperBlock(token, {
        blockId,
        newData: {
          voteId: 999,
          voterId: 999,
          candidateId: 999,
          candidateNombre: "Manipulado",
          partido: "Falso",
          emittedAt: new Date().toISOString(),
        },
      });

      setMessage(data.message);
      await loadBlockchain();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Error al alterar bloque";
      setError(msg);
    } finally {
      setLoadingAction(false);
    }
  };

  useEffect(() => {
    void loadVoters();
    void loadCandidates();
    void loadResults();
    void loadBlockchain();
  }, []);

  const handleCreateVoter = async (payload: {
    nombres: string;
    apellidos: string;
    carnet: string;
    fechaNacimiento: string;
  }) => {
    try {
      setLoadingAction(true);
      setError("");
      setMessage("");

      const token = getToken();
      const data = await createVoter(token, payload);

      setMessage(data.message);
      await loadVoters();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Error al registrar votante";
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
      setError("");
      setMessage("");

      const token = getToken();
      const data = await createCandidate(token, payload);

      setMessage(data.message);
      await loadCandidates();
      await loadResults();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Error al registrar candidato";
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
          subtitle="Gestiona votantes, candidatos, resultados y blockchain del sistema electoral."
        />

        {(message || error) && (
          <div className="admin-alerts">
            {message && <div className="alert success">{message}</div>}
            {error && <div className="alert error">{error}</div>}
          </div>
        )}

        {activeSection === "resumen" && (
          <div className="admin-content">
            <DashboardSummary
              totalVoters={voters.length}
              totalCandidates={candidates.length}
              activeCandidates={activeCandidates}
              totalVotes={totalVotes}
              loading={
                loadingVoters ||
                loadingCandidates ||
                loadingResults ||
                loadingBlockchain
              }
            />
          </div>
        )}

        {activeSection === "votantes" && (
          <div className="admin-content">
            <VotersModule
              voters={voters}
              loading={loadingVoters}
              loadingAction={loadingAction}
              onCreateVoter={handleCreateVoter}
            />
          </div>
        )}

        {activeSection === "candidatos" && (
          <div className="admin-content">
            <CandidatesModule
              candidates={candidates}
              loading={loadingCandidates}
              loadingAction={loadingAction}
              onCreateCandidate={handleCreateCandidate}
            />
          </div>
        )}

        {activeSection === "resultados" && (
          <div className="admin-content">
            <ResultsModule
              results={results}
              loading={loadingResults}
              totalVotes={totalVotes}
            />
          </div>
        )}

        {activeSection === "blockchain" && (
          <div className="admin-content">
            <BlockchainModule
              blocks={blocks}
              validation={blockchainValidation}
              loading={loadingBlockchain}
              loadingAction={loadingAction}
              onRefresh={loadBlockchain}
              onTamperBlock={handleTamperBlock}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
