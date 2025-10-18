import { useGame } from '../../contexts/GameContext';
import { Trophy, Heart, Zap, TrendingUp, User } from 'lucide-react';
import ProgressBar from '../ui/ProgressBar';
import Badge from '../ui/Badge';
import './GameLayout.css';

const GameLayout = ({ children, phase, phaseTitle }) => {
  const { gameState } = useGame();

  return (
    <div className="game-layout">
      {/* Header con información del jugador */}
      <header className="game-header">
        <div className="header-left">
          <div className="player-info">
            <User size={20} />
            <span>{gameState.playerName}</span>
            <Badge variant="primary" size="sm">
              {gameState.role === 'athlete' ? 'Deportista' : 'Entrenador'}
            </Badge>
          </div>
        </div>

        <div className="header-center">
          <h1 className="phase-title">
            Fase {phase}: {phaseTitle}
          </h1>
        </div>

        <div className="header-right">
          <div className="score-display">
            <Trophy size={20} />
            <span className="score-value">{gameState.score}</span>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-label">
            <Heart size={16} />
            <span>Salud</span>
          </div>
          <ProgressBar
            value={gameState.health}
            variant="dynamic"
            size="sm"
            showPercentage={false}
          />
          <span className="stat-value">{gameState.health}%</span>
        </div>

        <div className="stat-item">
          <div className="stat-label">
            <Zap size={16} />
            <span>Fatiga</span>
          </div>
          <ProgressBar
            value={gameState.fatigue}
            variant={gameState.fatigue > 70 ? 'danger' : gameState.fatigue > 40 ? 'warning' : 'success'}
            size="sm"
            showPercentage={false}
          />
          <span className="stat-value">{gameState.fatigue}%</span>
        </div>

        <div className="stat-item">
          <div className="stat-label">
            <TrendingUp size={16} />
            <span>Rendimiento</span>
          </div>
          <ProgressBar
            value={gameState.performance}
            variant="primary"
            size="sm"
            showPercentage={false}
          />
          <span className="stat-value">{gameState.performance}%</span>
        </div>
      </div>

      {/* Contenido principal */}
      <main className="game-main">
        {children}
      </main>
    </div>
  );
};

export default GameLayout;