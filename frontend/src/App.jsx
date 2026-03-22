import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setHealth(data))
      .catch(() => setHealth({ status: 'unreachable' }))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <header className="header">
        <div className="logo">⚡</div>
        <h1>LTI ATS running</h1>
        <p className="subtitle">Applicant Tracking System</p>
      </header>

      <section className="card">
        <h2>Estado del sistema</h2>
        {loading ? (
          <p className="status loading">Verificando backend...</p>
        ) : (
          <div className="status-grid">
            <div className={`status-item ${health?.status === 'ok' ? 'ok' : 'error'}`}>
              <span className="dot" />
              <span>
                Backend:{' '}
                <strong>{health?.status === 'ok' ? 'Conectado' : 'Sin conexión'}</strong>
              </span>
            </div>
            <div className={`status-item ${health?.database === 'connected' ? 'ok' : 'error'}`}>
              <span className="dot" />
              <span>
                Base de datos:{' '}
                <strong>{health?.database === 'connected' ? 'Conectada' : 'Desconectada'}</strong>
              </span>
            </div>
            {health?.timestamp && (
              <div className="status-item ok">
                <span className="dot" />
                <span>
                  Última verificación:{' '}
                  <strong>{new Date(health.timestamp).toLocaleTimeString()}</strong>
                </span>
              </div>
            )}
          </div>
        )}
      </section>

      <section className="card info">
        <h2>Servicios</h2>
        <ul>
          <li>Frontend — <code>http://localhost:5173</code></li>
          <li>Backend — <code>http://localhost:3001</code></li>
          <li>Health — <code>http://localhost:3001/health</code></li>
          <li>PostgreSQL — <code>localhost:5432</code></li>
        </ul>
      </section>
    </div>
  );
}

export default App;
