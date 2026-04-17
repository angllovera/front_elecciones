import type { Candidate, MyVoteResponse } from '../../pages/VoterDashboard';

interface CandidatesVotingModuleProps {
  candidates: Candidate[];
  loadingCandidates: boolean;
  loadingVote: boolean;
  myVote: MyVoteResponse | null;
  onVote: (candidateId: number) => void;
}

function CandidatesVotingModule({
  candidates,
  loadingCandidates,
  loadingVote,
  myVote,
  onVote,
}: CandidatesVotingModuleProps) {
  const hasVote = myVote?.hasVote ?? false;

  return (
    <section className="voter-card">
      <div className="voter-section-head">
        <div>
          <h2>Candidatos disponibles</h2>
          <p>Revisa la información y emite tu voto por una sola opción.</p>
        </div>
      </div>

      {loadingCandidates ? (
        <p>Cargando candidatos...</p>
      ) : candidates.length === 0 ? (
        <p>No hay candidatos registrados.</p>
      ) : (
        <div className="candidate-grid">
          {candidates.map((candidate) => (
            <article key={candidate.id} className="candidate-card">
              {candidate.fotoUrl ? (
                <img
                  src={candidate.fotoUrl}
                  alt={candidate.nombre}
                  className="candidate-image"
                />
              ) : (
                <div className="candidate-image candidate-image--empty">Sin foto</div>
              )}

              <div className="candidate-body">
                <h3>{candidate.nombre}</h3>
                <p>
                  <strong>Partido:</strong> {candidate.partido}
                </p>
                <p>
                  <strong>Estado:</strong>{' '}
                  {candidate.activo ? 'Activo' : 'Inactivo'}
                </p>

                <button
                  className="vote-btn"
                  onClick={() => onVote(candidate.id)}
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
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default CandidatesVotingModule;