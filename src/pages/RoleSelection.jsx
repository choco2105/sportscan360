import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import { User, Users, ArrowRight, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import './RoleSelection.css';

const RoleSelection = () => {
  const navigate = useNavigate();
  const { gameState, startGame } = useGame();
  const [selectedRole, setSelectedRole] = useState(null);

  const roles = [
    {
      id: 'athlete',
      title: 'Deportista',
      icon: <User size={48} />,
      description: 'Mejora tu rendimiento físico y técnico sin lesionarte',
      objectives: [
        '🎯 Optimizar tu desempeño deportivo',
        '💪 Mejorar tu técnica de entrenamiento',
        '🛡️ Prevenir lesiones por sobrecarga',
        '📊 Aprender a interpretar tus datos biométricos'
      ],
      color: 'primary'
    },
    {
      id: 'coach',
      title: 'Entrenador',
      icon: <Users size={48} />,
      description: 'Analiza datos y diseña estrategias personalizadas',
      objectives: [
        '📈 Analizar métricas de rendimiento',
        '🎓 Diseñar planes de entrenamiento óptimos',
        '⚕️ Identificar riesgos de lesión tempranamente',
        '🧠 Tomar decisiones basadas en datos'
      ],
      color: 'success'
    }
  ];

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
  };

  const handleContinue = () => {
    if (selectedRole) {
      startGame(gameState.playerName, selectedRole);
      navigate('/tutorial');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="role-selection-container">
      <div className="role-content">
        <div className="role-header animate-slideDown">
          <h1 className="role-title">Elige tu Rol</h1>
          <p className="role-subtitle">
            Selecciona cómo quieres experimentar SportScan 360
          </p>
        </div>

        <div className="roles-grid animate-slideUp">
          {roles.map((role) => (
            <div
              key={role.id}
              className={`role-card ${selectedRole === role.id ? 'role-selected' : ''}`}
              onClick={() => handleRoleSelect(role.id)}
            >
              <div className="role-card-header">
                <div className={`role-icon role-icon-${role.color}`}>
                  {role.icon}
                </div>
                <h2 className="role-card-title">{role.title}</h2>
              </div>

              <p className="role-description">{role.description}</p>

              <div className="role-objectives">
                <h3 className="objectives-title">Objetivos:</h3>
                <ul className="objectives-list">
                  {role.objectives.map((objective, index) => (
                    <li key={index}>{objective}</li>
                  ))}
                </ul>
              </div>

              {selectedRole === role.id && (
                <div className="role-badge">
                  <span>✓ Seleccionado</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="role-actions">
          <Button
            variant="secondary"
            size="lg"
            onClick={handleBack}
            icon={<ArrowLeft size={20} />}
          >
            Volver
          </Button>
          <Button
            variant="primary"
            size="lg"
            onClick={handleContinue}
            disabled={!selectedRole}
            icon={<ArrowRight size={20} />}
          >
            Continuar
          </Button>
        </div>

        <div className="role-info">
          <p>💡 Tip: Ambos roles ofrecen experiencias únicas de aprendizaje</p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;