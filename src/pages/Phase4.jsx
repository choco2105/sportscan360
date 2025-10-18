import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import GameLayout from '../components/game/GameLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Award, Target, ArrowRight, CheckCircle } from 'lucide-react';
import './Phase4.css';

const Phase4 = () => {
  const navigate = useNavigate();
  const { gameState, addScore, nextPhase } = useGame();
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Generar datos de progreso simulados
  const progressData = [
    { fase: 'Inicial', rendimiento: 50, salud: 100, fatiga: 0 },
    { fase: 'Fase 1', rendimiento: gameState.performance * 0.6, salud: gameState.health * 0.95, fatiga: 5 },
    { fase: 'Fase 2', rendimiento: gameState.performance * 0.8, salud: gameState.health * 0.92, fatiga: gameState.fatigue * 0.5 },
    { fase: 'Fase 3', rendimiento: gameState.performance, salud: gameState.health, fatiga: gameState.fatiga },
  ];

  const statsComparison = [
    { metrica: 'Frecuencia Cardíaca', valor: gameState.stats.heartRate, optimo: 75, unidad: 'bpm' },
    { metrica: 'Oxigenación', valor: gameState.stats.oxygen, optimo: 98, unidad: '%' },
    { metrica: 'Técnica', valor: gameState.stats.technique, optimo: 85, unidad: '%' },
  ];

  const trainingPlans = [
    {
      id: 'balanced',
      title: 'Plan Equilibrado',
      description: 'Balance óptimo entre rendimiento y recuperación',
      icon: <Target />,
      benefits: [
        'Mejora gradual del rendimiento (+15%)',
        'Reducción de fatiga (-10%)',
        'Mantenimiento de salud óptima',
        'Bajo riesgo de lesión'
      ],
      score: 30,
      recommendation: 'Ideal para desarrollo sostenible a largo plazo'
    },
    {
      id: 'intensive',
      title: 'Plan Intensivo',
      description: 'Enfocado en maximizar rendimiento rápidamente',
      icon: <TrendingUp />,
      benefits: [
        'Mejora acelerada (+25%)',
        'Aumento de fatiga (+15%)',
        'Requiere monitoreo constante',
        'Riesgo medio de lesión'
      ],
      score: 20,
      recommendation: 'Solo para atletas experimentados con buena condición base'
    },
    {
      id: 'recovery',
      title: 'Plan de Recuperación',
      description: 'Prioriza la salud y reducción de fatiga',
      icon: <Award />,
      benefits: [
        'Recuperación completa de fatiga (-30%)',
        'Mejora de salud (+20%)',
        'Mantenimiento de técnica',
        'Riesgo mínimo de lesión'
      ],
      score: 25,
      recommendation: 'Recomendado cuando los niveles de fatiga son altos'
    }
  ];

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    addScore(plan.score);
  };

  const handleContinue = () => {
    if (selectedPlan) {
      addScore(40); // Bonus por completar análisis
      nextPhase();
      navigate('/game/phase5');
    }
  };

  const decisionsHistory = gameState.decisions || [];
  const correctDecisions = decisionsHistory.filter(d => d.decision?.isCorrect).length;
  const totalDecisions = decisionsHistory.length;
  const accuracyRate = totalDecisions > 0 ? ((correctDecisions / totalDecisions) * 100).toFixed(0) : 0;

  return (
    <GameLayout phase={4} phaseTitle="Análisis y Estrategia">
      <div className="phase4-container">
        <Card variant="primary">
          <h2>📊 Objetivo de la Fase</h2>
          <p>
            Revisa tus estadísticas y progreso. Analiza los datos recopilados y diseña
            una estrategia para el siguiente entrenamiento basándote en la información.
          </p>
        </Card>

        {/* Resumen de desempeño */}
        <div className="stats-grid">
          <Card variant="success">
            <div className="stat-card">
              <Award size={48} className="stat-icon" />
              <div>
                <h3>Puntuación Total</h3>
                <p className="stat-value">{gameState.score}</p>
              </div>
            </div>
          </Card>
          <Card variant="primary">
            <div className="stat-card">
              <Target size={48} className="stat-icon" />
              <div>
                <h3>Tasa de Precisión</h3>
                <p className="stat-value">{accuracyRate}%</p>
              </div>
            </div>
          </Card>
          <Card variant="info">
            <div className="stat-card">
              <TrendingUp size={48} className="stat-icon" />
              <div>
                <h3>Rendimiento Actual</h3>
                <p className="stat-value">{gameState.performance}%</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Gráfico de progreso */}
        <Card>
          <h3 className="chart-title">📈 Evolución del Rendimiento</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="fase" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#252541', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#fff'
                }} 
              />
              <Legend />
              <Line type="monotone" dataKey="rendimiento" stroke="#00A8E8" strokeWidth={3} name="Rendimiento" />
              <Line type="monotone" dataKey="salud" stroke="#00D9A3" strokeWidth={3} name="Salud" />
              <Line type="monotone" dataKey="fatiga" stroke="#FFB800" strokeWidth={3} name="Fatiga" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Comparación de métricas */}
        <Card>
          <h3 className="chart-title">📊 Métricas vs Valores Óptimos</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statsComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="metrica" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#252541', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#fff'
                }} 
              />
              <Legend />
              <Bar dataKey="valor" fill="#00A8E8" name="Tu Valor" />
              <Bar dataKey="optimo" fill="#00D9A3" name="Valor Óptimo" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Planes de entrenamiento */}
        <div className="section-header">
          <h2>🎯 Selecciona tu Estrategia de Entrenamiento</h2>
          <p>Basándote en tus datos, elige el plan más adecuado para tu próxima sesión</p>
        </div>

        <div className="plans-grid">
          {trainingPlans.map((plan) => (
            <Card
              key={plan.id}
              variant={selectedPlan?.id === plan.id ? 'primary' : 'default'}
              hoverable
              onClick={() => handleSelectPlan(plan)}
              className={`plan-card ${selectedPlan?.id === plan.id ? 'selected' : ''}`}
            >
              <div className="plan-icon">{plan.icon}</div>
              <h3>{plan.title}</h3>
              <p className="plan-description">{plan.description}</p>
              
              <div className="benefits-list">
                {plan.benefits.map((benefit, idx) => (
                  <div key={idx} className="benefit-item">
                    <CheckCircle size={16} />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="plan-recommendation">
                <Badge variant="info" size="sm">
                  {plan.recommendation}
                </Badge>
              </div>

              {selectedPlan?.id === plan.id && (
                <Badge variant="success" className="selected-badge">
                  ✓ Plan Seleccionado
                </Badge>
              )}
            </Card>
          ))}
        </div>

        {selectedPlan && (
          <Card variant="success" className="completion-card animate-slideUp">
            <div className="completion-content">
              <CheckCircle size={48} className="completion-icon" />
              <h2>Plan de Entrenamiento Definido</h2>
              <p>
                Has seleccionado el <strong>{selectedPlan.title}</strong>. 
                Esta estrategia guiará tu próxima sesión de entrenamiento.
              </p>
              <Button
                variant="success"
                size="lg"
                onClick={handleContinue}
                icon={<ArrowRight />}
              >
                Continuar a Competencia Final
              </Button>
            </div>
          </Card>
        )}
      </div>
    </GameLayout>
  );
};

export default Phase4;