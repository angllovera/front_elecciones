type VoterSection = 'estado' | 'candidatos';

interface VoterSidebarProps {
  activeSection: VoterSection;
  onChangeSection: (section: VoterSection) => void;
  onLogout: () => void;
}

function VoterSidebar({
  activeSection,
  onChangeSection,
  onLogout,
}: VoterSidebarProps) {
  return (
    <aside className="voter-sidebar">
      <div className="voter-sidebar__brand">
        <div className="voter-brand-badge">VT</div>
        <div>
          <h2>Elecciones</h2>
          <p>Votante</p>
        </div>
      </div>

      <nav className="voter-sidebar__nav">
        <button
          className={activeSection === 'estado' ? 'voter-nav-btn active' : 'voter-nav-btn'}
          onClick={() => onChangeSection('estado')}
        >
          Estado del voto
        </button>

        <button
          className={activeSection === 'candidatos' ? 'voter-nav-btn active' : 'voter-nav-btn'}
          onClick={() => onChangeSection('candidatos')}
        >
          Candidatos
        </button>
      </nav>

      <button className="voter-logout-btn" onClick={onLogout}>
        Cerrar sesión
      </button>
    </aside>
  );
}

export default VoterSidebar;