import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { Trophy, Award, Target, RotateCcw, Home } from 'lucide-react';
import './Summary.css';

const Summary = () => {
  const navigate = useNavigate();
  const { gameState, resetGame } = useGame();

  const handlePlayAgain = () => {
    resetGame();
    navigate('/');
  };

  const handleHome = () => {
    navigate('/');
  };

  // Calcular estadísticas
  const totalDecisions = gameState.decisions?.length || 0;
  const correctDecisions = gameState.decisions?.filter(d => d.decision?.isCorrect).length || 0;
  const accuracyRate = totalDecisions > 0 ? ((correctDecisions / totalDecisions) * 100).toFixed(0) : 0;

  // Determinar calificación
  const getGrade = (score) => {
    if (score >= 400) return { grade: 'S', label: 'Excepcional', color: 'success' };
    if (score >= 300) return { grade: 'A', label: 'Excelente', color: 'primary' };
    if (score >= 200) return { grade: 'B', label: 'Muy Bueno', color: 'info' };
    if (score >= 100) return { grade: 'C', label: 'Bueno', color: 'warning' };
    return { grade: 'D', label: 'Mejorable', color: 'secondary' };
  };

  const gradeInfo = getGrade(gameState.score);

  const statisticsData = [
    {
      label: 'Puntuación Total',
      value: gameState.score,
      icon: <Trophy />,
      color: 'primary'
    },
    {
      label: 'Fases Completadas',
      value: `${gameState.completedPhases?.length || 0} / 5`,
      icon: <Target />,
      color: 'success'
    },
    {
      label: 'Tasa de Precisión',
      value: `${accuracyRate}%`,
      icon: <Award />,
      color: 'info'
    },
    {
      label: 'Logros Obtenidos',
      value: gameState.achievements?.length || 0,
      icon: <Award />,
      color: 'warning'
    }
  ];

  return (
    <div className="summary-container">
      <div className="summary-content">
        <Card variant="primary" className="summary-header">
          <div className="grade-circle" style={{ 
            background: `var(--gradient-${gradeInfo.color})` 
          }}>
            <span className="grade-letter">{gradeInfo.grade}</span>
          </div>
          <h1>¡Experiencia Completada!</h1>
          <Badge variant={gradeInfo.color} size="lg">
            {gradeInfo.label}
          </Badge>
          <p className="player-name">
            {gameState.playerName} - {gameState.role === 'athlete' ? 'Deportista' : 'Entrenador'}
          </p>
        </Card>

        <div className="statistics-grid">
          {statisticsData.map((stat, index) => (
            <Card key={index} hoverable>
              <div className="statistic-card">
                <div className="stat-icon" style={{ 
                  background: `var(--gradient-${stat.color})` 
                }}>
                  {stat.icon}
                </div>
                <div className="stat-content">
                  <span className="stat-label">{stat.label}</span>
                  <span className="stat-value">{stat.value}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card>
          <h2>📊 Métricas Finales</h2>
          <div className="metrics-grid">
            <div className="metric-item">
              <span className="metric-label">Salud</span>
              <div className="metric-bar">
                <div 
                  className="metric-fill health"
                  style={{ width: `${gameState.health}%` }}
                ></div>
              </div>
              <span className="metric-value">{gameState.health}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Fatiga</span>
              <div className="metric-bar">
                <div 
                  className="metric-fill fatigue"
                  style={{ width: `${gameState.fatigue}%` }}
                ></div>
              </div>
              <span className="metric-value">{gameState.fatigue}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Rendimiento</span>
              <div className="metric-bar">
                <div 
                  className="metric-fill performance"
                  style={{ width: `${gameState.performance}%` }}
                ></div>
              </div>
              <span className="metric-value">{gameState.performance}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Técnica</span>
              <div className="metric-bar">
                <div 
                  className="metric-fill technique"
                  style={{ width: `${gameState.stats.technique}%` }}
                ></div>
              </div>
              <span className="metric-value">{gameState.stats.technique}%</span>
            </div>
          </div>
        </Card>

        {gameState.achievements && gameState.achievements.length > 0 && (
          <Card variant="success">
            <h2>🏆 Tus Logros</h2>
            <div className="achievements-summary">
              {gameState.achievements.map((achievement, index) => (
                <Badge key={index} variant="success" size="lg">
                  {achievement}
                </Badge>
              ))}
            </div>
          </Card>
        )}

        <Card>
          <h2>💡 Reflexión Final</h2>
          <p className="reflection-text">
            Has completado exitosamente la experiencia SportScan 360. A lo largo de las 5 fases,
            aprendiste sobre monitoreo biométrico, interpretación de datos, prevención de lesiones
            y toma de decisiones basada en evidencia científica.
          </p>
          <p className="reflection-text">
            Estos conceptos son fundamentales en las Ciencias del Deporte modernas, donde la
            tecnología y los datos juegan un papel crucial en la optimización del rendimiento
            deportivo y la salud de los atletas.
          </p>
        </Card>

        <Card variant="primary">
          <h2>🎓 Próximos Pasos</h2>
          <ul className="next-steps">
            <li>Explora más sobre tecnologías biométricas en el deporte</li>
            <li>Investiga sobre análisis de datos deportivos</li>
            <li>Aprende sobre metodologías de entrenamiento personalizadas</li>
            <li>Profundiza en prevención y rehabilitación de lesiones</li>
          </ul>
        </Card>

        <div className="action-buttons">
          <Button
            variant="primary"
            size="lg"
            onClick={handlePlayAgain}
            icon={<RotateCcw />}
          >
            Jugar de Nuevo
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={handleHome}
            icon={<Home />}
          >
            Volver al Inicio
          </Button>
        </div>

        <div className="footer-info">
          <p>
            🎓 <strong>SportScan 360</strong> - Proyecto Académico<br />
            Ciencias del Deporte | Tecnologías Emergentes | Design Thinking
          </p>
        </div>
      </div>
    </div>
  );
};

export default Summary;