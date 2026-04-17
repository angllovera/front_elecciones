import type { VoteResult } from '../../pages/AdminDashboard';

interface ResultsModuleProps {
  results: VoteResult[];
  loading: boolean;
  totalVotes: number;
}

function ResultsModule({ results, loading, totalVotes }: ResultsModuleProps) {
  return (
    <section className="card">
      <div className="section-head">
        <div>
          <h2>Resultados electorales</h2>
          <p>Visualización consolidada de votos por candidato.</p>
        </div>

        <div className="results-total">
          Total de votos: <strong>{totalVotes}</strong>
        </div>
      </div>

      {loading ? (
        <p>Cargando resultados...</p>
      ) : results.length === 0 ? (
        <p>Aún no hay votos registrados.</p>
      ) : (
        <div className="table-wrap">
          <table className="pro-table">
            <thead>
              <tr>
                <th>ID candidato</th>
                <th>Nombre</th>
                <th>Partido</th>
                <th>Total votos</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result) => (
                <tr key={result.candidateId}>
                  <td>{result.candidateId}</td>
                  <td>{result.nombre}</td>
                  <td>{result.partido}</td>
                  <td>
                    <span className="votes-chip">{result.totalVotes}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ResultsModule;