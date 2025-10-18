import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import GameLayout from '../components/game/GameLayout';
import SensorDisplay from '../components/sensors/SensorDisplay';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import { Trophy, Flame, Target, Award, Home } from 'lucide-react';
import { calculateHeartRate, calculateOxygen, calculateSpeed, assessInjuryRisk } from '../utils/sensorSimulator';
import './Phase5.css';

const Phase5 = () => {
  const navigate = useNavigate();
  const { gameState, updateStats, addScore, updateFatigue, updatePerformance, addAchievement } = useGame();
  const [competitionState, setCompetitionState] = useState('ready'); // ready, competing, finished
  const [progress, setProgress] = useState(0);
  const [competitionTime, setCompetitionTime] = useState(0);
  const [finalScore, setFinalScore] = useState(0);
  const [achievements, setAchievements] = useState([]);

  const COMPETITION_DURATION = 30; // 30 segundos de competencia

  useEffect(() => {
    let interval;
    if (competitionState === 'competing' && competitionTime < COMPETITION_DURATION) {
      interval = setInterval(() => {
        setCompetitionTime(prev => {
          const newTime = prev + 1;
          const newProgress = (newTime / COMPETITION_DURATION) * 100;
          setProgress(newProgress);

          // Simular competencia con intensidad variable
          const intensity = 70 + Math.sin(newTime / 5) * 20; // Varía entre 50-90
          const newStats = {
            heartRate: calculateHeartRate(intensity, gameState.fatigue),
            oxygen: calculateOxygen(calculateHeartRate(intensity, gameState.fatigue)),
            speed: calculateSpeed('sprint', gameState.stats.technique, gameState.fatigue),
            angle: gameState.stats.angle,
            technique: gameState.stats.technique
          };
          
          updateStats(newStats);

          // Acumular fatiga gradualmente
          if (newTime % 5 === 0) {
            updateFatigue(3);
          }

          // Mejorar rendimiento basado en decisiones previas
          if (newTime % 10 === 0) {
            const performanceGain = Math.floor(gameState.performance / 20);
            updatePerformance(performanceGain);
          }

          return newTime;
        });
      }, 1000);
    } else if (competitionTime >= COMPETITION_DURATION && competitionState === 'competing') {
      finishCompetition();
    }
    
    return () => clearInterval(interval);
  }, [competitionState, competitionTime]);

  const startCompetition = () => {
    setCompetitionState('competing');
  };

  const finishCompetition = () => {
    setCompetitionState('finished');
    
    // Calcular puntuación final
    const baseScore = gameState.score;
    const performanceBonus = gameState.performance * 2;
    const healthBonus = gameState.health;
    const fatiguepenalty = gameState.fatigue;
    const techniqueBonus = gameState.stats.technique;
    
    const total = Math.round(baseScore + performanceBonus + healthBonus - fatiguepenalty + techniqueBonus);
    setFinalScore(total);
    addScore(performanceBonus);

    // Otorgar logros
    const earnedAchievements = [];
    
    if (gameState.health > 80) {
      earnedAchievements.push({ 
        id: 'healthy', 
        title: '🏥 Salud de Hierro', 
        description: 'Mantuviste tu salud por encima del 80%' 
      });
      addAchievement('healthy');
    }
    
    if (gameState.fatigue < 30) {
      earnedAchievements.push({ 
        id: 'energetic', 
        title: '⚡ Energía Infinita', 
        description: 'Completaste con fatiga mínima' 
      });
      addAchievement('energetic');
    }
    
    if (gameState.performance > 70) {
      earnedAchievements.push({ 
        id: 'performer', 
        title: '🎯 Alto Rendimiento', 
        description: 'Alcanzaste más del 70% de rendimiento' 
      });
      addAchievement('performer');
    }
    
    if (gameState.score > 200) {
      earnedAchievements.push({ 
        id: 'master', 
        title: '🏆 Maestro SportScan', 
        description: 'Obtuviste más de 200 puntos' 
      });
      addAchievement('master');
    }

    if (gameState.stats.technique > 80) {
      earnedAchievements.push({ 
        id: 'technical', 
        title: '💪 Técnica Perfecta', 
        description: 'Dominaste la técnica deportiva' 
      });
      addAchievement('technical');
    }

    setAchievements(earnedAchievements);
  };

  const handleFinish = () => {
    navigate('/summary');
  };

  const riskLevel = assessInjuryRisk(gameState.fatigue, gameState.health, gameState.stats.heartRate);

  return (
    <GameLayout phase={5} phaseTitle="Competencia Virtual">
      <div className="phase5-container">
        {competitionState === 'ready' && (
          <>
            <Card variant="primary" className="intro-card">
              <Trophy size={64} className="trophy-icon" />
              <h2>🏁 ¡Competencia Final!</h2>
              <p>
                Es momento de poner en práctica todo lo aprendido. Mantén el equilibrio
                entre rendimiento, salud y técnica para obtener la mejor puntuación.
              </p>
              <div className="competition-stats">
                <div className="stat-item">
                  <Target size={24} />
                  <span>Duración: {COMPETITION_DURATION} segundos</span>
                </div>
                <div className="stat-item">
                  <Flame size={24} />
                  <span>Intensidad: Alta</span>
                </div>
                <div className="stat-item">
                  <Award size={24} />
                  <span>Logros desbloqueables: 5</span>
                </div>
              </div>
            </Card>

            <div className="readiness-check">
              <Card>
                <h3>📊 Estado Actual del Atleta</h3>
                <div className="readiness-grid">
                  <div className="readiness-item">
                    <span>Salud</span>
                    <ProgressBar value={gameState.health} variant="success" />
                  </div>
                  <div className="readiness-item">
                    <span>Fatiga</span>
                    <ProgressBar value={gameState.fatiga} variant="warning" />
                  </div>
                  <div className="readiness-item">
                    <span>Rendimiento</span>
                    <ProgressBar value={gameState.performance} variant="primary" />
                  </div>
                  <div className="readiness-item">
                    <span>Técnica</span>
                    <ProgressBar value={gameState.stats.technique} variant="success" />
                  </div>
                </div>
              </Card>
            </div>

            <Button
              variant="success"
              size="lg"
              fullWidth
              onClick={startCompetition}
              icon={<Trophy />}
            >
              Iniciar Competencia
            </Button>
          </>
        )}

        {competitionState === 'competing' && (
          <>
            <Card variant="primary" className="competition-progress">
              <h2>🏃 En Competencia...</h2>
              <div className="time-display">
                {competitionTime}s / {COMPETITION_DURATION}s
              </div>
              <ProgressBar 
                value={progress} 
                variant="primary" 
                size="lg"
                animated
              />
            </Card>

            <SensorDisplay stats={gameState.stats} />

            <Card variant={
              riskLevel === 'critical' ? 'danger' : 
              riskLevel === 'high' ? 'warning' : 'success'
            }>
              <div className="risk-indicator">
                <h3>Estado de Riesgo: {
                  riskLevel === 'critical' ? '🔴 CRÍTICO' :
                  riskLevel === 'high' ? '🟠 ALTO' :
                  riskLevel === 'medium' ? '🟡 MEDIO' : '🟢 BAJO'
                }</h3>
                <p>
                  {riskLevel === 'critical' && '⚠️ Niveles críticos detectados - Considera detener'}
                  {riskLevel === 'high' && '⚠️ Niveles altos - Monitorea cuidadosamente'}
                  {riskLevel === 'medium' && '✓ Niveles aceptables - Continúa con precaución'}
                  {riskLevel === 'low' && '✓ Niveles óptimos - Excelente desempeño'}
                </p>
              </div>
            </Card>
          </>
        )}

        {competitionState === 'finished' && (
          <div className="results-container animate-fadeIn">
            <Card variant="success" className="results-header">
              <Trophy size={80} className="trophy-icon animate-heartbeat" />
              <h1>¡Competencia Completada!</h1>
              <p>Has demostrado un excelente manejo del SportScan 360</p>
            </Card>

            <div className="score-display-large">
              <Card variant="primary">
                <h2>Puntuación Final</h2>
                <div className="final-score">{finalScore}</div>
                <Badge variant="success" size="lg">
                  Puntos Totales
                </Badge>
              </Card>
            </div>

            <div className="final-stats-grid">
              <Card>
                <div className="final-stat">
                  <span className="label">Salud Final</span>
                  <span className="value">{gameState.health}%</span>
                  <ProgressBar value={gameState.health} variant="success" />
                </div>
              </Card>
              <Card>
                <div className="final-stat">
                  <span className="label">Fatiga Final</span>
                  <span className="value">{gameState.fatiga}%</span>
                  <ProgressBar value={gameState.fatiga} variant="warning" />
                </div>
              </Card>
              <Card>
                <div className="final-stat">
                  <span className="label">Rendimiento</span>
                  <span className="value">{gameState.performance}%</span>
                  <ProgressBar value={gameState.performance} variant="primary" />
                </div>
              </Card>
              <Card>
                <div className="final-stat">
                  <span className="label">Técnica</span>
                  <span className="value">{gameState.stats.technique}%</span>
                  <ProgressBar value={gameState.stats.technique} variant="success" />
                </div>
              </Card>
            </div>

            {achievements.length > 0 && (
              <Card variant="primary">
                <h2>🏆 Logros Desbloqueados</h2>
                <div className="achievements-grid">
                  {achievements.map((achievement) => (
                    <div key={achievement.id} className="achievement-item animate-slideUp">
                      <div className="achievement-icon">{achievement.title.split(' ')[0]}</div>
                      <div>
                        <h4>{achievement.title}</h4>
                        <p>{achievement.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <Card>
              <h3>🎓 Aprendizaje Completado</h3>
              <p>
                Has experimentado todas las fases del SportScan 360 y aprendido sobre:
              </p>
              <ul className="learning-list">
                <li>✓ Monitoreo de sensores biométricos en tiempo real</li>
                <li>✓ Interpretación de datos de rendimiento</li>
                <li>✓ Prevención de lesiones mediante análisis de fatiga</li>
                <li>✓ Toma de decisiones basada en datos</li>
                <li>✓ Diseño de estrategias de entrenamiento personalizadas</li>
              </ul>
            </Card>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleFinish}
              icon={<Home />}
            >
              Ver Resumen Final
            </Button>
          </div>
        )}
      </div>
    </GameLayout>
  );
};

export default Phase5;