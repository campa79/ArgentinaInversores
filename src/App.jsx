import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Ticker from './components/Ticker';
import NewsCard from './components/NewsCard';
import { auth, loginWithGoogle, logout } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { getNews, getTickerData } from './services/newsService';

function App() {
  const [user, setUser] = useState(null);
  const [news, setNews] = useState([]);
  const [ticker, setTicker] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe = () => {};
    
    if (auth) {
      unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });
    }

    const fetchData = async () => {
      try {
        const [newsData, tickerData] = await Promise.all([
          getNews(),
          getTickerData()
        ]);
        setNews(newsData);
        setTicker(tickerData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      alert("Error al iniciar sesión con Google. Revisa la consola.");
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="app">
      <Navbar user={user} onLogin={handleLogin} onLogout={handleLogout} />
      
      <main className="container">
        <Ticker data={ticker} />

        <div className="dashboard-grid">
          <div className="main-content" style={{ borderRight: '1px solid var(--border-color)', paddingRight: '24px' }}>
            <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '4px', height: '20px', backgroundColor: 'var(--google-blue)', borderRadius: '2px' }}></span>
              Noticias Destacadas
            </h2>
            
            {loading ? (
              <p style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>Cargando noticias de primera mano...</p>
            ) : (
              <div className="feed" style={{ display: 'flex', flexDirection: 'column' }}>
                {news.map((item, idx) => (
                  <NewsCard key={idx} {...item} />
                ))}
              </div>
            )}
          </div>

          <aside className="sidebar">
            <section style={{ marginBottom: '32px' }}>
              <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '4px', height: '16px', backgroundColor: '#EA4335', borderRadius: '2px' }}></span>
                Argentina Economista
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {news.filter(n => n.category.includes('Argentina')).map((n, i) => (
                  <div key={i} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', cursor: 'pointer' }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>{n.title}</h4>
                    <small style={{ color: 'var(--text-secondary)' }}>{n.time}</small>
                  </div>
                ))}
                {!news.some(n => n.category.includes('Argentina')) && <p>Actualizando noticias locales...</p>}
              </div>
            </section>

            <section>
              <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '4px', height: '16px', backgroundColor: '#FBBC05', borderRadius: '2px' }}></span>
                Materias Primas & Geopolítica
              </h3>
              <div style={{ padding: '16px', backgroundColor: 'var(--surface-color)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                {ticker.filter(t => t.label === 'Oro' || t.label === 'Petróleo').map((t, i) => (
                  <div key={i} className="flex justify-between" style={{ marginBottom: i === 0 ? '8px' : '0' }}>
                    <span style={{ fontSize: '14px' }}>{t.symbol} ({t.label})</span>
                    <span style={{ fontWeight: '600' }}>US$ {t.price}</span>
                  </div>
                ))}
              </div>
            </section>
            
            {!user && (
              <div style={{ 
                marginTop: '32px', 
                padding: '24px', 
                backgroundColor: '#e8f0fe', 
                borderRadius: '8px',
                border: '1px solid #d2e3fc'
              }}>
                <h4 style={{ color: '#1967d2', marginBottom: '8px' }}>Acceso Premium</h4>
                <p style={{ fontSize: '13px', color: '#1967d2' }}>Inicia sesión con Google para acceder a análisis exclusivos y alertas en tiempo real.</p>
                <button 
                  onClick={handleLogin}
                  style={{ 
                    marginTop: '16px',
                    backgroundColor: 'var(--google-blue)', 
                    color: 'white', 
                    padding: '8px 16px', 
                    borderRadius: '4px',
                    width: '100%'
                  }}
                >
                  Identificarse
                </button>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
