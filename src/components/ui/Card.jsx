import './Card.css';


const Card = ({ 
  children, 
  title, 
  subtitle,
  icon,
  variant = 'default',
  hoverable = false,
  onClick,
  className = ''
}) => {
  const cardClass = `
    card 
    card-${variant} 
    ${hoverable ? 'card-hoverable' : ''}
    ${onClick ? 'card-clickable' : ''}
    ${className}
  `.trim();

  return (
    <div className={cardClass} onClick={onClick}>
      {(title || icon) && (
        <div className="card-header">
          {icon && <div className="card-icon">{icon}</div>}
          <div className="card-header-text">
            {title && <h3 className="card-title">{title}</h3>}
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
        </div>
      )}
      <div className="card-body">
        {children}
      </div>
    </div>
  );
};

export default Card;
