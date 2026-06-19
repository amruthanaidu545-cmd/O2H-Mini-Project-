function StatsCard({ title, value, icon, borderClass, iconColor }) {
  return (
    <div className={`card h-100 shadow-sm card-hover-lift ${borderClass}`} style={{ border: 'none', borderRadius: 'var(--radius-lg)' }}>
      <div className="card-body d-flex align-items-center justify-content-between p-4">
        <div>
          <span className="text-uppercase text-muted fw-semibold small" style={{ letterSpacing: '0.5px' }}>
            {title}
          </span>
          <h2 className="display-6 fw-bold mt-1 mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            {value}
          </h2>
        </div>
        <div 
          className="rounded-3 d-flex align-items-center justify-content-center" 
          style={{ 
            width: '52px', 
            height: '52px', 
            backgroundColor: `${iconColor}12`, // 7% opacity of the color
            color: iconColor 
          }}
        >
          <i className={`bi bi-${icon}`} style={{ fontSize: '1.6rem' }}></i>
        </div>
      </div>
    </div>
  );
}

export default StatsCard;
