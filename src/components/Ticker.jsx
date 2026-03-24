import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const TickerItem = ({ symbol, price, change, label }) => {
  const isPositive = change >= 0;
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      padding: '12px 24px',
      borderRight: '1px solid var(--border-color)',
      minWidth: '180px'
    }}>
      <div className="flex align-center justify-between" style={{ marginBottom: '4px' }}>
        <span style={{ fontWeight: '600', fontSize: '14px' }}>{symbol}</span>
        <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{label}</span>
      </div>
      <div className="flex align-center gap-2">
        <span style={{ fontSize: '16px', fontWeight: '500' }}>{price}</span>
        <span style={{ 
          fontSize: '13px', 
          color: isPositive ? '#137333' : '#a50e0e',
          display: 'flex',
          alignItems: 'center',
          gap: '2px',
          backgroundColor: isPositive ? '#e6f4ea' : '#fce8e6',
          padding: '2px 6px',
          borderRadius: '4px'
        }}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {isPositive ? '+' : ''}{change}%
        </span>
      </div>
    </div>
  );
};

const Ticker = ({ data }) => {
  const displayData = data && data.length > 0 ? data : [
    { symbol: 'CARGANDO', price: '...', change: 0, label: '...' },
  ];

  return (
    <div style={{ 
      overflowX: 'auto', 
      backgroundColor: 'white', 
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      margin: '24px 0',
      display: 'flex',
      scrollbarWidth: 'none',
      boxShadow: '0 1px 2px rgba(60,64,67,0.1)'
    }}>
      {displayData.map((item, idx) => (
        <TickerItem key={idx} {...item} />
      ))}
    </div>
  );
};

export default Ticker;
