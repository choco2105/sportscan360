import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import GameLayout from '../components/game/GameLayout';
import SensorDisplay from '../components/sensors/SensorDisplay';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { AlertTriangle, Heart, Coffee, Repeat, ArrowRight, CheckCircle } from 'lucide-react';
import { assessInjuryRisk, generateRecommendation } from '../utils/sensorSimulator';
import './Phase3.css';

const Phase3 = () => {
  const navigate = useNavigate();
  const { gameState, addScore, updateFatigue, updateHealth, updatePerformance, makeDecision, nextPhase } = useGame();
  const [currentScenario, setCurrentScenario] = useState(0);
  const [decisionsMade, setDecisionsMade] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastDecision, setLastDecision] = useState(null);

  const scenarios = [
    {
      id: 1,
      title: 'Señal de Fatiga Moderada',
      description: 'El atleta muestra señales de fatiga. La frecuencia cardíaca está en 165 bpm y la fatiga en 45%.',
      riskLevel: 'medium',
      options: [
        {
          id: 'continue',
          text: 'Continuar con el mismo ritmo',
          icon: <Repeat />,
          effects: { fatigue: +20, health: -15, performance: +5, score: -15 },
          feedback: 'Decisión riesgosa. Ignorar señales de fatiga puede llevar a lesiones.',
          isCorrect: false
        },
        {
          id: 'reduce',
          text: 'Reducir intensidad',
          icon: <Heart />,
          effects: { fatigue: +5, health: +5, performance: +10, score: +20 },
          feedback: '¡Excelente decisión! Ajustar la intensidad previene lesiones y mantiene el rendimiento.',
          isCorrect: true
        },
        {
          id: 'rest',
          text: 'Tomar descanso activo',
          icon: <Coffee />,
          effects: { fatigue: -10, health: +10, performance: 0, score: +10 },
          feedback: 'Buena decisión preventiva. El descanso activo ayuda a recuperar.',
          isCorrect: true
        }
      ]
    },
    {
      id: 2,
      title: 'Frecuencia Cardíaca Alta',
      description: 'La frecuencia cardíaca alcanzó 185 bpm. El atleta reporta mareos leves.',
      riskLevel: 'high',
      options: [
        {
          id: 'stop',
          text: 'Detener ejercicio inmediatamente',
          icon: <AlertTriangle />,
          effects: { fatigue: -15, health: +20, performance: -5, score: +25 },
          feedback: '¡Decisión correcta! La seguridad del atleta es prioritaria.',
          isCorrect: true
        },
        {
          id: 'slow',
          text: 'Reducir a caminata lenta',
          icon: <Heart />,
          effects: { fatiga: +5, health: +10, performance: -3, score: +15 },
          feedback: 'Decisión aceptable, pero detener sería más seguro con estos signos.',
          isCorrect: true
        },
        {
          id: 'push',
          text: 'Motivar a continuar',
          icon: <Repeat />,
          effects: { fatigue: +25, health: -25, performance: 0, score: -20 },
          feedback: 'Decisión peligrosa. Los mareos con FC alta requieren atención inmediata.',
          isCorrect: false
        }
      ]
    },
    {
      id: 3,
      title: 'Nivel Crítico de Fatiga',
      description: 'Fatiga en 75%, oxigenación al 94%, y técnica deteriorándose.',
      riskLevel: 'critical',
      options: [
        {
          id: 'emergency',
          text: 'Detener y evaluar',
          icon: <AlertTriangle />,
          effects: { fatigue: -20, health: +15, performance: -10, score: +30 },
          feedback: '¡Excelente! Reconocer una situación crítica previene lesiones graves.',
          isCorrect: true
        },
        {
          id: 'light',
          text: 'Cambiar a ejercicio ligero',
          icon: <Repeat />,
          effects: { fatigue: +10, health: -10, performance: -5, score: -10 },
          feedback: 'Con estos niveles críticos, se requiere detención completa.',
          isCorrect: false
        },
        {
          id: 'ignore',
          text: 'Ignorar y continuar',
          icon: <Repeat />,
          effects: { fatigue: +30, health: -30, performance: -15, score: -25 },
          feedback: 'Decisión muy peligrosa. Riesgo crítico de lesión grave.',
          isCorrect: false
        }
      ]
    }
  ];

  const currentScenarioData = scenarios[currentScenario];
  const riskLevel = assessInjuryRisk(gameState.fatigue, gameState.health, gameState.stats.heartRate);
  const recommendations = generateRecommendation(gameState.stats, gameState.fatigue, gameState.health);

  const handleDecision = (option) => {
    // Aplicar efectos
    if (option.effects.fatigue) updateFatigue(option.effects.fatigue);
    if (option.effects.health) updateHealth(option.effects.health);
    if (option.effects.performance) updatePerformance(option.effects.performance);
    if (option.effects.score) addScore(option.effects.score);

    // Registrar decisión
    makeDecision({
      scenario: currentScenarioData.title,
      option: option.text,
      isCorrect: option.isCorrect
    });

    setLastDecision(option);
    setDecisionsMade([...decisionsMade, { scenario: currentScenario, option: option.id, isCorrect: option.isCorrect }]);
    setShowFeedback(true);
  };

  const handleNextScenario = () => {
    setShowFeedback(false);
    setLastDecision(null);
    
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1);
    }
  };

  const handleContinue = () => {
    const correctDecisions = decisionsMade.filter(d => d.isCorrect).length;
    if (correctDecisions >= 2) {
      addScore(50);
    }
    nextPhase();
    navigate('/game/phase4');
  };

  const allScenariosCompleted = decisionsMade.length === scenarios.length;
  const correctCount = decisionsMade.filter(d => d.isCorrect).length;

  return (
    <GameLayout phase={3} phaseTitle="Control de Fatiga y Prevención">
      <div className="phase3-container">
        <Card variant="warning">
          <h2>⚠️ Objetivo de la Fase</h2>
          <p>
            Aprende a identificar señales de sobrecarga y tomar decisiones para prevenir lesiones.
            Analiza cada situación cuidadosamente antes de decidir.
          </p>
          <div className="stats-display">
            <Badge variant="info">Escenarios: {decisionsMade.length} / {scenarios.length}</Badge>
            <Badge variant="success">Decisiones correctas: {correctCount}</Badge>
          </div>
        </Card>

        <SensorDisplay stats={gameState.stats} />

        {/* Alertas del sistema */}
        <Card variant={
          riskLevel === 'critical' ? 'danger' : 
          riskLevel === 'high' ? 'warning' : 
          riskLevel === 'medium' ? 'warning' : 'success'
        }>
          <div className="risk-alert">
            <AlertTriangle size={32} />
            <div>
              <h3>Nivel de Riesgo: {riskLevel === 'critical' ? '🔴 CRÍTICO' : 
                  riskLevel === 'high' ? '🟠 ALTO' : 
                  riskLevel === 'medium' ? '🟡 MEDIO' : '🟢 BAJO'}</h3>
              <div className="recommendations">
                {recommendations.map((rec, idx) => (
                  <p key={idx}>{rec}</p>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {!allScenariosCompleted && (
          <Card variant="primary" className="scenario-card">
            <div className="scenario-header">
              <Badge variant={
                currentScenarioData.riskLevel === 'critical' ? 'danger' :
                currentScenarioData.riskLevel === 'high' ? 'warning' : 'info'
              }>
                Escenario {currentScenario + 1}
              </Badge>
              <h2>{currentScenarioData.title}</h2>
              <p>{currentScenarioData.description}</p>
            </div>

            {!showFeedback ? (
              <div className="options-grid">
                {currentScenarioData.options.map((option) => (
                  <Card
                    key={option.id}
                    hoverable
                    onClick={() => handleDecision(option)}
                    className="option-card"
                  >
                    <div className="option-icon">{option.icon}</div>
                    <h3>{option.text}</h3>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="feedback-section animate-slideUp">
                <div className={`feedback-header ${lastDecision.isCorrect ? 'correct' : 'incorrect'}`}>
                  {lastDecision.isCorrect ? (
                    <>
                      <CheckCircle size={48} />
                      <h3>¡Decisión Correcta!</h3>
                    </>
                  ) : (
                    <>
                      <AlertTriangle size={48} />
                      <h3>Decisión Mejorable</h3>
                    </>
                  )}
                </div>
                <p className="feedback-text">{lastDecision.feedback}</p>
                
                <div className="effects-display">
                  <h4>Efectos de tu decisión:</h4>
                  <div className="effects-grid">
                    {lastDecision.effects.fatigue !== 0 && (
                      <div className={`effect ${lastDecision.effects.fatigue > 0 ? 'negative' : 'positive'}`}>
                        Fatiga: {lastDecision.effects.fatigue > 0 ? '+' : ''}{lastDecision.effects.fatigue}%
                      </div>
                    )}
                    {lastDecision.effects.health !== 0 && (
                      <div className={`effect ${lastDecision.effects.health > 0 ? 'positive' : 'negative'}`}>
                        Salud: {lastDecision.effects.health > 0 ? '+' : ''}{lastDecision.effects.health}%
                      </div>
                    )}
                    {lastDecision.effects.performance !== 0 && (
                      <div className={`effect ${lastDecision.effects.performance > 0 ? 'positive' : 'negative'}`}>
                        Rendimiento: {lastDecision.effects.performance > 0 ? '+' : ''}{lastDecision.effects.performance}%
                      </div>
                    )}
                    {lastDecision.effects.score !== 0 && (
                      <div className={`effect ${lastDecision.effects.score > 0 ? 'positive' : 'negative'}`}>
                        Puntos: {lastDecision.effects.score > 0 ? '+' : ''}{lastDecision.effects.score}
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleNextScenario}
                  icon={<ArrowRight />}
                >
                  Continuar
                </Button>
              </div>
            )}
          </Card>
        )}

        {allScenariosCompleted && (
          <Card variant="success" className="completion-card animate-slideUp">
            <div className="completion-content">
              <CheckCircle size={64} className="completion-icon" />
              <h2>¡Fase Completada!</h2>
              <p>
                Has completado todos los escenarios de prevención de lesiones.
                Decisiones correctas: {correctCount} de {scenarios.length}
              </p>
              <Button
                variant="success"
                size="lg"
                onClick={handleContinue}
                icon={<ArrowRight />}
              >
                Continuar a Fase 4
              </Button>
            </div>
          </Card>
        )}
      </div>
    </GameLayout>
  );
};

export default Phase3;