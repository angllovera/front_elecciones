interface DashboardSummaryProps {
  totalVoters: number;
  totalCandidates: number;
  activeCandidates: number;
  totalVotes: number;
  loading: boolean;
}

function DashboardSummary({
  totalVoters,
  totalCandidates,
  activeCandidates,
  totalVotes,
  loading,
}: DashboardSummaryProps) {
  if (loading) {
    return <div className="card">Cargando resumen...</div>;
  }

  return (
    <section>
      <div className="section-head">
        <div>
          <h2>Resumen general</h2>
          <p>Vista rápida del estado actual del sistema electoral.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Votantes registrados</span>
          <strong>{totalVoters}</strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">Candidatos registrados</span>
          <strong>{totalCandidates}</strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">Candidatos activos</span>
          <strong>{activeCandidates}</strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">Votos emitidos</span>
          <strong>{totalVotes}</strong>
        </div>
      </div>
    </section>
  );
}

export default DashboardSummary;