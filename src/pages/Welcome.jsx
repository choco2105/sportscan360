import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import { Activity, Trophy, Target } from 'lucide-react';
import Button from '../components/ui/Button';
import './Welcome.css';

const Welcome = () => {
  const navigate = useNavigate();
  const { startGame } = useGame();
  const [playerName, setPlayerName] = useState('');

  const handleStart = () => {
    if (playerName.trim()) {
      navigate('/role-selection');
    }
  };

  return (
    <div className="welcome-container">
      <div className="welcome-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <div className="welcome-content animate-fadeIn">
        <div className="logo-container animate-slideDown">
          <Activity size={64} className="logo-icon" />
          <h1 className="logo-text">SportScan 360</h1>
          <p className="logo-subtitle">Sistema Inteligente de Monitoreo Deportivo</p>
        </div>

        <div className="welcome-card animate-slideUp">
          <h2 className="welcome-title">Bienvenido al Futuro del Entrenamiento</h2>
          <p className="welcome-description">
            Experimenta el poder de la tecnología aplicada al deporte. Monitorea tu rendimiento,
            previene lesiones y optimiza tu entrenamiento con datos en tiempo real.
          </p>

          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <Activity />
              </div>
              <h3>Monitoreo en Tiempo Real</h3>
              <p>Sensores biométricos avanzados</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <Target />
              </div>
              <h3>Análisis Inteligente</h3>
              <p>Recomendaciones personalizadas</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <Trophy />
              </div>
              <h3>Prevención de Lesiones</h3>
              <p>Alertas y sugerencias preventivas</p>
            </div>
          </div>

          <div className="input-group">
            <input
              type="text"
              className="player-input"
              placeholder="Ingresa tu nombre"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleStart()}
              maxLength={20}
              autoFocus
            />
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleStart}
            disabled={!playerName.trim()}
          >
            Comenzar Experiencia
          </Button>

          <div className="welcome-footer">
            <p className="footer-text">
              🎓 Proyecto Académico - Ciencias del Deporte<br />
              📱 Design Thinking & Tecnologías Emergentes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;