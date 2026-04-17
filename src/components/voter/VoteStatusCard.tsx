import type { MyVoteResponse } from '../../pages/VoterDashboard';

interface VoteStatusCardProps {
  myVote: MyVoteResponse | null;
  loading: boolean;
}

function VoteStatusCard({ myVote, loading }: VoteStatusCardProps) {
  if (loading) {
    return <div className="voter-card">Verificando tu estado de votación...</div>;
  }

  if (myVote?.hasVote && myVote.vote) {
    return (
      <section className="voter-card">
        <div className="voter-section-head">
          <div>
            <h2>Estado de tu voto</h2>
            <p>Tu voto ya fue registrado correctamente en el sistema.</p>
          </div>
        </div>

        <div className="vote-summary success">
          <span className="vote-badge">Voto emitido</span>
          <h3>{myVote.vote.candidate.nombre}</h3>
          <p>
            Partido: <strong>{myVote.vote.candidate.partido}</strong>
          </p>
          <p>
            Fecha del voto:{' '}
            <strong>{new Date(myVote.vote.createdAt).toLocaleString()}</strong>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="voter-card">
      <div className="voter-section-head">
        <div>
          <h2>Estado de tu voto</h2>
          <p>Aún no has emitido tu voto en esta elección.</p>
        </div>
      </div>

      <div className="vote-summary pending">
        <span className="vote-badge pending">Pendiente</span>
        <h3>Tu voto está pendiente</h3>
        <p>Dirígete al módulo de candidatos para seleccionar una opción y votar.</p>
      </div>
    </section>
  );
}

export default VoteStatusCard;