import { useState } from 'react';
import type { Voter } from '../../pages/AdminDashboard';

interface VotersModuleProps {
  voters: Voter[];
  loading: boolean;
  loadingAction: boolean;
  onCreateVoter: (payload: {
    nombres: string;
    apellidos: string;
    carnet: string;
    fechaNacimiento: string;
  }) => Promise<void>;
}

function VotersModule({
  voters,
  loading,
  loadingAction,
  onCreateVoter,
}: VotersModuleProps) {
  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [carnet, setCarnet] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await onCreateVoter({
      nombres,
      apellidos,
      carnet,
      fechaNacimiento,
    });

    setNombres('');
    setApellidos('');
    setCarnet('');
    setFechaNacimiento('');
  };

  return (
    <section className="module-grid">
      <div className="card">
        <div className="section-head">
          <div>
            <h2>Registrar votante</h2>
            <p>Agrega nuevos votantes habilitados para ingresar al sistema.</p>
          </div>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field">
            <label>Nombres</label>
            <input value={nombres} onChange={(e) => setNombres(e.target.value)} />
          </div>

          <div className="field">
            <label>Apellidos</label>
            <input value={apellidos} onChange={(e) => setApellidos(e.target.value)} />
          </div>

          <div className="field">
            <label>Carnet</label>
            <input value={carnet} onChange={(e) => setCarnet(e.target.value)} />
          </div>

          <div className="field">
            <label>Fecha de nacimiento</label>
            <input
              type="date"
              value={fechaNacimiento}
              onChange={(e) => setFechaNacimiento(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button className="primary-btn" type="submit" disabled={loadingAction}>
              {loadingAction ? 'Guardando...' : 'Registrar votante'}
            </button>
          </div>
        </form>
      </div>

      <div className="card">
        <div className="section-head">
          <div>
            <h2>Lista de votantes</h2>
            <p>Consulta rápida de los ciudadanos registrados.</p>
          </div>
        </div>

        {loading ? (
          <p>Cargando votantes...</p>
        ) : voters.length === 0 ? (
          <p>No hay votantes registrados.</p>
        ) : (
          <div className="table-wrap">
            <table className="pro-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombres</th>
                  <th>Apellidos</th>
                  <th>Carnet</th>
                  <th>Nacimiento</th>
                  <th>Activo</th>
                </tr>
              </thead>
              <tbody>
                {voters.map((voter) => (
                  <tr key={voter.id}>
                    <td>{voter.id}</td>
                    <td>{voter.nombres}</td>
                    <td>{voter.apellidos}</td>
                    <td>{voter.carnet}</td>
                    <td>{voter.fechaNacimiento}</td>
                    <td>
                      <span className={voter.activo ? 'badge success' : 'badge danger'}>
                        {voter.activo ? 'Activo' : 'Inactivo'}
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

export default VotersModule;