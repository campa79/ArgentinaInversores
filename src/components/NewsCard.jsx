import React from 'react';

const NewsCard = ({ category, title, description, time, image, isLarge }) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: isLarge ? 'column' : 'row',
      gap: '16px',
      padding: '16px',
      borderBottom: '1px solid var(--border-color)',
      cursor: 'pointer',
      transition: 'background 0.2s',
    }}
    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
    >
      {image && (
        <div style={{ 
          width: isLarge ? '100%' : '180px', 
          height: isLarge ? '300px' : '120px',
          borderRadius: '8px',
          overflow: 'hidden',
          backgroundColor: '#eee',
          flexShrink: 0
        }}>
          <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}
      
      <div style={{ flex: 1 }}>
        <span style={{ 
          fontSize: '12px', 
          fontWeight: '600', 
          color: 'var(--google-blue)', 
          textTransform: 'uppercase',
          display: 'block',
          marginBottom: '4px'
        }}>
          {category}
        </span>
        <h3 style={{ 
          fontSize: isLarge ? '22px' : '18px', 
          marginBottom: '8px',
          color: 'var(--text-primary)',
          lineHeight: 1.3
        }}>
          {title}
        </h3>
        <p style={{ 
          fontSize: '14px', 
          color: 'var(--text-secondary)',
          display: '-webkit-box',
          WebkitLineClamp: isLarge ? 3 : 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {description}
        </p>
        <span style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>
          {time}
        </span>
      </div>
    </div>
  );
};

export default NewsCard;
