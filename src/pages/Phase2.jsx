import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import GameLayout from '../components/game/GameLayout';
import SensorDisplay from '../components/sensors/SensorDisplay';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { Zap, TrendingUp, Activity, ArrowRight } from 'lucide-react';
import { calculateHeartRate, calculateOxygen, calculateSpeed, calculateAngle, calculateFatigueAccumulation } from '../utils/sensorSimulator';
import './Phase2.css';

const Phase2 = () => {
  const navigate = useNavigate();
  const { gameState, updateStats, addScore, updateFatigue, updatePerformance, makeDecision, nextPhase } = useGame();
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [exerciseTime, setExerciseTime] = useState(0);
  const [isExercising, setIsExercising] = useState(false);
  const [completedExercises, setCompletedExercises] = useState([]);

  const exercises = [
    {
      id: 'sprint',
      name: 'Sprint Corto',
      description: 'Carrera de alta intensidad - 10 segundos',
      intensity: 90,
      duration: 10,
      icon: <Zap />,
      techniqueImprovement: 5,
      fatigueIncrease: 15,
      performanceGain: 10
    },
    {
      id: 'jog',
      name: 'Trote Moderado',
      description: 'Carrera de intensidad media - 15 segundos',
      intensity: 60,
      duration: 15,
      icon: <Activity />,
      techniqueImprovement: 3,
      fatigueIncrease: 8,
      performanceGain: 7
    },
    {
      id: 'technique',
      name: 'Ejercicio Técnico',
      description: 'Movimientos controlados - 12 segundos',
      intensity: 40,
      duration: 12,
      icon: <TrendingUp />,
      techniqueImprovement: 8,
      fatigueIncrease: 5,
      performanceGain: 12
    }
  ];

  useEffect(() => {
    let interval;
    if (isExercising && selectedExercise && exerciseTime < selectedExercise.duration) {
      interval = setInterval(() => {
        setExerciseTime(prev => {
          const newTime = prev + 1;
          
          // Simular sensores durante ejercicio
          const progress = newTime / selectedExercise.duration;
          const currentIntensity = selectedExercise.intensity * progress;
          
          const newStats = {
            heartRate: calculateHeartRate(currentIntensity, gameState.fatigue),
            oxygen: calculateOxygen(calculateHeartRate(currentIntensity, gameState.fatigue)),
            speed: calculateSpeed(selectedExercise.id, gameState.stats.technique, gameState.fatigue),
            angle: calculateAngle('knee', gameState.stats.technique),
            technique: Math.min(100, gameState.stats.technique + (selectedExercise.techniqueImprovement / selectedExercise.duration))
          };
          
          updateStats(newStats);
          
          return newTime;
        });
      }, 1000);
    } else if (exerciseTime >= selectedExercise?.duration && isExercising) {
      completeExercise();
    }
    
    return () => clearInterval(interval);
  }, [isExercising, exerciseTime, selectedExercise]);

  const startExercise = (exercise) => {
    setSelectedExercise(exercise);
    setExerciseTime(0);
    setIsExercising(true);
  };

  const completeExercise = () => {
    setIsExercising(false);
    setCompletedExercises([...completedExercises, selectedExercise.id]);
    
    // Aplicar efectos del ejercicio
    updateFatigue(selectedExercise.fatigueIncrease);
    updatePerformance(selectedExercise.performanceGain);
    addScore(20);
    makeDecision({
      type: 'exercise_completed',
      exercise: selectedExercise.name,
      performance: selectedExercise.performanceGain
    });
    
    setSelectedExercise(null);
    setExerciseTime(0);
  };

  const handleContinue = () => {
    if (completedExercises.length >= 2) {
      addScore(30);
      nextPhase();
      navigate('/game/phase3');
    }
  };

  const canContinue = completedExercises.length >= 2;

  return (
    <GameLayout phase={2} phaseTitle="Entrenamiento Técnico">
      <div className="phase2-container">
        <Card variant="primary">
          <h2>🎯 Objetivo de la Fase</h2>
          <p>
            Realiza diferentes ejercicios y observa cómo los sensores registran cambios en tu rendimiento.
            Completa al menos 2 ejercicios para avanzar.
          </p>
          <Badge variant="info">
            Ejercicios completados: {completedExercises.length} / 2+
          </Badge>
        </Card>

        <SensorDisplay stats={gameState.stats} />

        <div className="exercises-grid">
          {exercises.map((exercise) => {
            const isCompleted = completedExercises.includes(exercise.id);
            const isActive = selectedExercise?.id === exercise.id;

            return (
              <Card
                key={exercise.id}
                variant={isActive ? 'primary' : 'default'}
                className={`exercise-card ${isCompleted ? 'completed' : ''}`}
              >
                <div className="exercise-header">
                  <div className="exercise-icon">{exercise.icon}</div>
                  <div>
                    <h3>{exercise.name}</h3>
                    <p>{exercise.description}</p>
                  </div>
                </div>

                <div className="exercise-stats">
                  <div className="stat">
                    <span>Intensidad:</span>
                    <Badge variant={exercise.intensity > 70 ? 'danger' : 'warning'}>
                      {exercise.intensity}%
                    </Badge>
                  </div>
                  <div className="stat">
                    <span>Mejora Técnica:</span>
                    <Badge variant="success">+{exercise.techniqueImprovement}</Badge>
                  </div>
                  <div className="stat">
                    <span>Fatiga:</span>
                    <Badge variant="warning">+{exercise.fatigueIncrease}</Badge>
                  </div>
                </div>

                {isActive && (
                  <div className="exercise-progress">
                    <div className="time-display">
                      {exerciseTime}s / {exercise.duration}s
                    </div>
                    <div className="progress-bar-container">
                      <div 
                        className="progress-bar"
                        style={{ width: `${(exerciseTime / exercise.duration) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {!isCompleted && !isActive && (
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => startExercise(exercise)}
                    disabled={isExercising}
                  >
                    Iniciar Ejercicio
                  </Button>
                )}

                {isCompleted && (
                  <Badge variant="success" className="completed-badge">
                    ✓ Completado
                  </Badge>
                )}
              </Card>
            );
          })}
        </div>

        {canContinue && (
          <Card variant="success" className="animate-slideUp">
            <div className="completion-section">
              <h2>¡Excelente Progreso!</h2>
              <p>Has completado suficientes ejercicios. Estás listo para la siguiente fase.</p>
              <Button
                variant="success"
                size="lg"
                onClick={handleContinue}
                icon={<ArrowRight />}
              >
                Continuar a Fase 3
              </Button>
            </div>
          </Card>
        )}
      </div>
    </GameLayout>
  );
};

export default Phase2;