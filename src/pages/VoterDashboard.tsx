import { useNavigate } from 'react-router-dom';

function VoterDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/', { replace: true });
  };

  return (
    <div>
      <h1>Panel del Votante</h1>
      <button onClick={handleLogout}>Cerrar sesión</button>
    </div>
  );
}

export default VoterDashboard;