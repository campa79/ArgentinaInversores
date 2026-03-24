import React from 'react';
import { Search, User, Bell, Menu } from 'lucide-react';

const Navbar = ({ user, onLogin }) => {
  return (
    <nav style={{ 
      borderBottom: '1px solid var(--border-color)', 
      padding: '8px 0',
      position: 'sticky',
      top: 0,
      backgroundColor: 'white',
      zIndex: 100
    }}>
      <div className="container flex align-center justify-between">
        <div className="flex align-center gap-3">
          <Menu size={24} style={{ color: 'var(--text-secondary)', cursor: 'pointer' }} />
          <h1 style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', fontSize: '22px' }}>
            <span style={{ color: 'var(--google-blue)' }}>Argentina</span>
            <span style={{ color: 'var(--text-secondary)', marginLeft: '6px', fontWeight: '400' }}>Inversores</span>
          </h1>
        </div>

        <div className="flex align-center gap-2" style={{ 
          backgroundColor: 'var(--surface-color)',
          padding: '8px 16px',
          borderRadius: '24px',
          width: '500px',
          maxWidth: '40%'
        }}>
          <Search size={20} style={{ color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Buscar noticias, cotizaciones..." 
            style={{ 
              border: 'none', 
              background: 'transparent', 
              outline: 'none', 
              width: '100%',
              fontSize: '15px'
            }} 
          />
        </div>

        <div className="flex align-center gap-3">
          <Bell size={20} style={{ color: 'var(--text-secondary)', cursor: 'pointer' }} />
          {user ? (
            <div className="flex align-center gap-2" style={{ cursor: 'pointer' }}>
              <img src={user.photoURL} alt="Avatar" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
            </div>
          ) : (
            <button 
              onClick={onLogin}
              style={{ 
                backgroundColor: 'var(--google-blue)', 
                color: 'white', 
                padding: '8px 24px', 
                borderRadius: '4px',
                fontWeight: '500',
                fontSize: '14px'
              }}
            >
              Acceder
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
