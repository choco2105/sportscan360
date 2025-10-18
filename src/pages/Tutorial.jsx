import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import { Heart, Wind, Gauge, AlertTriangle, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import './Tutorial.css';

const Tutorial = () => {
  const navigate = useNavigate();
  const { gameState } = useGame();
  const [currentStep, setCurrentStep] = useState(0);

  const tutorialSteps = [
    {
      title: '¡Bienvenido al SportScan 360!',
      icon: <CheckCircle size={64} />,
      description: `Hola ${gameState.playerName}, estás a punto de experimentar la tecnología más avanzada en monitoreo deportivo.`,
      details: [
        'SportScan 360 utiliza sensores biométricos para monitorear tu rendimiento en tiempo real',
        'Recibirás alertas y recomendaciones personalizadas',
        'Tu objetivo es mantener el equilibrio entre rendimiento y salud'
      ],
      color: 'primary'
    },
    {
      title: 'Frecuencia Cardíaca',
      icon: <Heart size={64} />,
      description: 'Monitorea los latidos de tu corazón durante el ejercicio',
      details: [
        '✅ Normal: 60-140 bpm durante ejercicio moderado',
        '⚠️ Alerta: 140-180 bpm - reduce intensidad',
        '🚨 Crítico: >180 bpm - detener ejercicio inmediatamente',
        'Una frecuencia muy alta puede indicar sobreesfuerzo'
      ],
      color: 'danger'
    },
    {
      title: 'Oxigenación (SpO2)',
      icon: <Wind size={64} />,
      description: 'Nivel de oxígeno en sangre',
      details: [
        '✅ Óptimo: 95-100%',
        '⚠️ Precaución: 93-95%',
        '🚨 Crítico: <93% - requiere atención',
        'Mantén una respiración controlada durante el ejercicio'
      ],
      color: 'info'
    },
    {
      title: 'Velocidad y Técnica',
      icon: <Gauge size={64} />,
      description: 'Monitoreo de desempeño y forma',
      details: [
        '📊 La velocidad varía según el tipo de ejercicio',
        '💪 La técnica mejora con práctica y atención',
        '🎯 Una buena técnica previene lesiones',
        'Los ángulos de movimiento son clave para la biomecánica correcta'
      ],
      color: 'success'
    },
    {
      title: 'Sistema de Alertas',
      icon: <AlertTriangle size={64} />,
      description: 'Prevención de lesiones y sobrecarga',
      details: [
        '🟢 Bajo riesgo: Continúa con normalidad',
        '🟡 Riesgo medio: Ajusta intensidad',
        '🟠 Riesgo alto: Reduce ejercicio',
        '🔴 Riesgo crítico: Detén inmediatamente',
        'Siempre presta atención a las alertas del sistema'
      ],
      color: 'warning'
    },
    {
      title: 'Sistema de Puntuación',
      icon: <CheckCircle size={64} />,
      description: 'Gana puntos tomando decisiones inteligentes',
      details: [
        '✅ +10 puntos: Decisiones saludables',
        '✅ +20 puntos: Mejora de rendimiento',
        '✅ +15 puntos: Prevención de lesiones',
        '❌ -15 puntos: Forzar al deportista',
        '❌ -20 puntos: Ignorar señales de alerta'
      ],
      color: 'primary'
    }
  ];

  const currentStepData = tutorialSteps[currentStep];

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/game/phase1');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    navigate('/game/phase1');
  };

  return (
    <div className="tutorial-container">
      <div className="tutorial-content">
        <div className="tutorial-progress">
          <div className="progress-bar-container">
            {tutorialSteps.map((_, index) => (
              <div
                key={index}
                className={`progress-dot ${index <= currentStep ? 'active' : ''}`}
              />
            ))}
          </div>
          <span className="progress-text">
            {currentStep + 1} / {tutorialSteps.length}
          </span>
        </div>

        <div className="tutorial-card animate-fadeIn">
          <div className={`tutorial-icon tutorial-icon-${currentStepData.color}`}>
            {currentStepData.icon}
          </div>

          <h1 className="tutorial-title">{currentStepData.title}</h1>
          <p className="tutorial-description">{currentStepData.description}</p>

          <div className="tutorial-details">
            {currentStepData.details.map((detail, index) => (
              <div key={index} className="detail-item animate-slideUp" style={{ animationDelay: `${index * 0.1}s` }}>
                {detail}
              </div>
            ))}
          </div>
        </div>

        <div className="tutorial-actions">
          <Button
            variant="secondary"
            size="lg"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            icon={<ArrowLeft size={20} />}
          >
            Anterior
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={handleSkip}
          >
            Saltar Tutorial
          </Button>

          <Button
            variant="primary"
            size="lg"
            onClick={handleNext}
            icon={<ArrowRight size={20} />}
          >
            {currentStep === tutorialSteps.length - 1 ? 'Comenzar Juego' : 'Siguiente'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Tutorial;