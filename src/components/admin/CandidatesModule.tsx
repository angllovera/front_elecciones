import { useState } from 'react';
import type { Candidate } from '../../pages/AdminDashboard';

interface CandidatesModuleProps {
  candidates: Candidate[];
  loading: boolean;
  loadingAction: boolean;
  onCreateCandidate: (payload: {
    nombre: string;
    partido: string;
    fotoUrl?: string;
  }) => Promise<void>;
}

function CandidatesModule({
  candidates,
  loading,
  loadingAction,
  onCreateCandidate,
}: CandidatesModuleProps) {
  const [nombre, setNombre] = useState('');
  const [partido, setPartido] = useState('');
  const [fotoUrl, setFotoUrl] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await onCreateCandidate({
      nombre,
      partido,
      fotoUrl: fotoUrl || undefined,
    });

    setNombre('');
    setPartido('');
    setFotoUrl('');
  };

  return (
    <section className="module-grid">
      <div className="card">
        <div className="section-head">
          <div>
            <h2>Registrar candidato</h2>
            <p>Administra las opciones disponibles en la papeleta.</p>
          </div>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field">
            <label>Nombre del candidato</label>
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} />
          </div>

          <div className="field">
            <label>Partido</label>
            <input value={partido} onChange={(e) => setPartido(e.target.value)} />
          </div>

          <div className="field field-full">
            <label>URL de foto</label>
            <input value={fotoUrl} onChange={(e) => setFotoUrl(e.target.value)} />
          </div>

          <div className="form-actions">
            <button className="primary-btn" type="submit" disabled={loadingAction}>
              {loadingAction ? 'Guardando...' : 'Registrar candidato'}
            </button>
          </div>
        </form>
      </div>

      <div className="card">
        <div className="section-head">
          <div>
            <h2>Lista de candidatos</h2>
            <p>Consulta los candidatos disponibles en la elección.</p>
          </div>
        </div>

        {loading ? (
          <p>Cargando candidatos...</p>
        ) : candidates.length === 0 ? (
          <p>No hay candidatos registrados.</p>
        ) : (
          <div className="table-wrap">
            <table className="pro-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Partido</th>
                  <th>Foto</th>
                  <th>Activo</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((candidate) => (
                  <tr key={candidate.id}>
                    <td>{candidate.id}</td>
                    <td>{candidate.nombre}</td>
                    <td>{candidate.partido}</td>
                    <td>
                      {candidate.fotoUrl ? (
                        <a href={candidate.fotoUrl} target="_blank" rel="noreferrer">
                          Ver foto
                        </a>
                      ) : (
                        'Sin foto'
                      )}
                    </td>
                    <td>
                      <span className={candidate.activo ? 'badge success' : 'badge danger'}>
                        {candidate.activo ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default CandidatesModule;