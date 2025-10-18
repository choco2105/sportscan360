import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import GameLayout from '../components/game/GameLayout';
import SensorDisplay from '../components/sensors/SensorDisplay';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { Activity, Play, Pause, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { calculateHeartRate, calculateOxygen, calculateSpeed, calculateAngle } from '../utils/sensorSimulator';
import './Phase1.css';

const Phase1 = () => {
  const navigate = useNavigate();
  const { gameState, updateStats, addScore, updateFatigue, nextPhase } = useGame();
  const [isWarmingUp, setIsWarmingUp] = useState(false);
  const [warmupTime, setWarmupTime] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  const warmupSteps = [
    {
      id: 'pulse',
      title: 'Medir Pulso en Reposo',
      description: 'Coloca el sensor en tu muñeca para medir tu frecuencia cardíaca basal',
      duration: 5,
      icon: <Activity />
    },
    {
      id: 'breathing',
      title: 'Verificar Oxigenación',
      description: 'Respira normalmente mientras medimos tu nivel de oxígeno',
      duration: 5,
      icon: <Activity />
    },
    {
      id: 'stretching',
      title: 'Estiramientos Dinámicos',
      description: 'Realiza movimientos suaves para preparar los músculos',
      duration: 10,
      icon: <Activity />
    }
  ];

  useEffect(() => {
    let interval;
    if (isWarmingUp && warmupTime < warmupSteps[currentStep].duration) {
      interval = setInterval(() => {
        setWarmupTime(prev => {
          const newTime = prev + 1;
          
          // Actualizar sensores durante el calentamiento
          const intensity = (newTime / warmupSteps[currentStep].duration) * 30;
          const newStats = {
            heartRate: calculateHeartRate(intensity, gameState.fatigue),
            oxygen: calculateOxygen(gameState.stats.heartRate),
            speed: calculateSpeed('walk', gameState.stats.technique, gameState.fatigue),
            angle: calculateAngle('knee', gameState.stats.technique),
            technique: gameState.stats.technique
          };
          
          updateStats(newStats);
          
          return newTime;
        });
      }, 1000);
    } else if (warmupTime >= warmupSteps[currentStep].duration && isWarmingUp) {
      // Paso completado
      completeCurrentStep();
    }
    
    return () => clearInterval(interval);
  }, [isWarmingUp, warmupTime, currentStep]);

  const startWarmup = () => {
    setIsWarmingUp(true);
  };

  const pauseWarmup = () => {
    setIsWarmingUp(false);
  };

  const completeCurrentStep = () => {
    const step = warmupSteps[currentStep];
    setCompletedSteps([...completedSteps, step.id]);
    setIsWarmingUp(false);
    setWarmupTime(0);
    
    // Dar puntos por completar el paso
    addScore(10);
    
    if (currentStep < warmupSteps.length - 1) {
      // Siguiente paso
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 1000);
    }
  };

  const handleContinue = () => {
    // Validar que todos los pasos estén completos
    if (completedSteps.length === warmupSteps.length) {
      addScore(20); // Bonus por completar todo
      updateFatigue(5); // Pequeño aumento de fatiga
      nextPhase();
      navigate('/game/phase2');
    }
  };

  const allStepsCompleted = completedSteps.length === warmupSteps.length;
  const currentStepData = warmupSteps[currentStep];
  const progress = (warmupTime / currentStepData.duration) * 100;

  return (
    <GameLayout phase={1} phaseTitle="Calentamiento Inteligente">
      <div className="phase1-container">
        <Card variant="primary" className="intro-card">
          <h2>🎯 Objetivo de la Fase</h2>
          <p>
            Aprende a usar correctamente el SportScan 360 para medir tus métricas basales.
            Un buen calentamiento es esencial para prevenir lesiones y optimizar el rendimiento.
          </p>
        </Card>

        <SensorDisplay stats={gameState.stats} />

        <div className="warmup-steps">
          {warmupSteps.map((step, index) => {
            const isCompleted = completedSteps.includes(step.id);
            const isCurrent = index === currentStep;
            const isLocked = index > currentStep;

            return (
              <Card
                key={step.id}
                className={`warmup-step ${isCurrent ? 'step-active' : ''} ${isCompleted ? 'step-completed' : ''} ${isLocked ? 'step-locked' : ''}`}
                variant={isCurrent ? 'primary' : 'default'}
              >
                <div className="step-header">
                  <div className="step-icon">
                    {isCompleted ? <CheckCircle size={32} /> : step.icon}
                  </div>
                  <div className="step-info">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                  <div className="step-status">
                    {isCompleted && (
                      <Badge variant="success">
                        <CheckCircle size={16} />
                        Completado
                      </Badge>
                    )}
                    {isCurrent && !isCompleted && (
                      <Badge variant="primary" pulse>
                        En Progreso
                      </Badge>
                    )}
                    {isLocked && (
                      <Badge variant="secondary">
                        Bloqueado
                      </Badge>
                    )}
                  </div>
                </div>

                {isCurrent && (
                  <div className="step-actions">
                    <div className="time-display">
                      <span className="time-label">Tiempo:</span>
                      <span className="time-value">{warmupTime}s / {step.duration}s</span>
                    </div>
                    
                    <div className="progress-container">
                      <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                    </div>

                    <div className="action-buttons">
                      {!isWarmingUp ? (
                        <Button
                          variant="success"
                          size="lg"
                          onClick={startWarmup}
                          icon={<Play size={20} />}
                        >
                          Iniciar
                        </Button>
                      ) : (
                        <Button
                          variant="warning"
                          size="lg"
                          onClick={pauseWarmup}
                          icon={<Pause size={20} />}
                        >
                          Pausar
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {allStepsCompleted && (
          <Card variant="success" className="completion-card animate-slideUp">
            <div className="completion-content">
              <CheckCircle size={48} className="completion-icon" />
              <h2>¡Calentamiento Completado!</h2>
              <p>
                Excelente trabajo. Has aprendido a usar los sensores básicos del SportScan 360.
                Estás listo para pasar a la siguiente fase.
              </p>
              <Button
                variant="success"
                size="lg"
                onClick={handleContinue}
                icon={<ArrowRight size={20} />}
              >
                Continuar a Fase 2
              </Button>
            </div>
          </Card>
        )}

        {gameState.role === 'coach' && (
          <Card variant="warning" className="coach-tip">
            <AlertCircle size={24} />
            <div>
              <h3>Consejo del Entrenador</h3>
              <p>
                Un calentamiento apropiado debe elevar gradualmente la frecuencia cardíaca
                sin generar fatiga excesiva. Observa cómo los sensores detectan cambios
                mínimos incluso en actividades de baja intensidad.
              </p>
            </div>
          </Card>
        )}
      </div>
    </GameLayout>
  );
};

export default Phase1;