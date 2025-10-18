import './ProgressBar.css';

const ProgressBar = ({ 
  value, 
  max = 100, 
  label, 
  variant = 'primary',
  showPercentage = true,
  animated = false,
  size = 'md',
  className = ''
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  const getVariantClass = () => {
    if (variant === 'dynamic') {
      if (percentage >= 75) return 'progress-success';
      if (percentage >= 50) return 'progress-warning';
      return 'progress-danger';
    }
    return `progress-${variant}`;
  };

  const progressClass = `
    progress 
    progress-${size}
    ${animated ? 'progress-animated' : ''}
    ${className}
  `.trim();

  return (
    <div className="progress-container">
      {label && (
        <div className="progress-label">
          <span>{label}</span>
          {showPercentage && <span className="progress-percentage">{percentage.toFixed(0)}%</span>}
        </div>
      )}
      <div className={progressClass}>
        <div 
          className={`progress-bar ${getVariantClass()}`}
          style={{ width: `${percentage}%` }}
        >
          {!label && showPercentage && (
            <span className="progress-text">{percentage.toFixed(0)}%</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;