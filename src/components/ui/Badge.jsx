import './Badge.css';

const Badge = ({ 
  children, 
  variant = 'primary',
  size = 'md',
  icon = null,
  pulse = false,
  className = ''
}) => {
  const badgeClass = `
    badge 
    badge-${variant}
    badge-${size}
    ${pulse ? 'badge-pulse' : ''}
    ${className}
  `.trim();

  return (
    <span className={badgeClass}>
      {icon && <span className="badge-icon">{icon}</span>}
      <span className="badge-text">{children}</span>
    </span>
  );
};

export default Badge;