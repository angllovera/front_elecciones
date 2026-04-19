type AdminSection =
  | 'resumen'
  | 'votantes'
  | 'candidatos'
  | 'resultados'
  | 'blockchain';

interface AdminSidebarProps {
  activeSection: AdminSection;
  onChangeSection: (section: AdminSection) => void;
  onLogout: () => void;
}

function AdminSidebar({
  activeSection,
  onChangeSection,
  onLogout,
}: AdminSidebarProps) {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__brand">
        <div className="brand-badge">EV</div>
        <div>
          <h2>Elecciones</h2>
          <p>Admin panel</p>
        </div>
      </div>

      <nav className="admin-sidebar__nav">
        <button
          className={activeSection === 'resumen' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => onChangeSection('resumen')}
        >
          Resumen
        </button>

        <button
          className={activeSection === 'votantes' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => onChangeSection('votantes')}
        >
          Votantes
        </button>

        <button
          className={activeSection === 'candidatos' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => onChangeSection('candidatos')}
        >
          Candidatos
        </button>

        <button
          className={activeSection === 'resultados' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => onChangeSection('resultados')}
        >
          Resultados
        </button>

        <button
          className={activeSection === 'blockchain' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => onChangeSection('blockchain')}
        >
          Blockchain
        </button>
      </nav>

      <button className="logout-btn" onClick={onLogout}>
        Cerrar sesión
      </button>
    </aside>
  );
}

export default AdminSidebar;