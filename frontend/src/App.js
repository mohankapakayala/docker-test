import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const helloRes = await fetch('http://localhost:8000/api/hello/');
      const helloData = await helloRes.json();
      setMessage(helloData.message);

      const itemsRes = await fetch('http://localhost:8000/api/items/');
      const itemsData = await itemsRes.json();
      setItems(itemsData.items);
    } catch (err) {
      setError('Failed to fetch data from backend. Make sure it\'s running on port 8000');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 Full Stack Application</h1>
        <p style={{ fontSize: '14px', color: '#666' }}>Frontend (React) + Backend (Django)</p>

        {loading && (
          <div style={{ marginTop: '20px', fontSize: '18px', color: '#0066cc' }}>
            ⏳ Loading data...
          </div>
        )}

        {error && (
          <div style={{
            marginTop: '20px',
            padding: '15px',
            backgroundColor: '#ffcccc',
            color: '#cc0000',
            borderRadius: '8px',
            border: '1px solid #ff6666'
          }}>
            ❌ {error}
          </div>
        )}

        {message && (
          <div style={{
            marginTop: '30px',
            padding: '20px',
            backgroundColor: '#e6f2ff',
            borderLeft: '4px solid #0066cc',
            borderRadius: '8px',
            fontSize: '18px'
          }}>
            <h2 style={{ color: '#0066cc', margin: '0 0 10px 0' }}>✅ Backend Response:</h2>
            <p style={{ margin: 0 }}>{message}</p>
          </div>
        )}

        {items.length > 0 && (
          <div style={{ marginTop: '30px', width: '100%', maxWidth: '600px' }}>
            <h2 style={{ color: '#333', marginBottom: '20px' }}>📋 Items from Backend:</h2>
            <div style={{
              display: 'grid',
              gap: '15px'
            }}>
              {items.map((item) => (
                <div key={item.id} style={{
                  padding: '15px',
                  backgroundColor: '#f9f9f9',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                  <h3 style={{ margin: '0 0 8px 0', color: '#0066cc' }}>
                    {item.id}. {item.name}
                  </h3>
                  <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={fetchData}
          style={{
            marginTop: '30px',
            padding: '12px 30px',
            fontSize: '16px',
            backgroundColor: '#0066cc',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'background-color 0.3s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#0052a3'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#0066cc'}
        >
          🔄 Refresh Data
        </button>
      </header>
    </div>
  );
}

export default App;
