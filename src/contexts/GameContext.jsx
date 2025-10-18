import { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};

const INITIAL_STATE = {
  playerName: '',
  role: null,
  currentPhase: 0,
  score: 0,
  health: 100,
  fatigue: 0,
  performance: 50,
  achievements: [],
  stats: {
    heartRate: 70,
    oxygen: 98,
    speed: 0,
    angle: 0,
    technique: 50
  },
  decisions: [],
  completedPhases: []
};

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState(() => {
    const saved = localStorage.getItem('sportscan360_save');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  useEffect(() => {
    localStorage.setItem('sportscan360_save', JSON.stringify(gameState));
  }, [gameState]);

  const startGame = (playerName, role) => {
    setGameState({
      ...INITIAL_STATE,
      playerName,
      role,
      currentPhase: 1
    });
  };

  const nextPhase = () => {
    setGameState(prev => ({
      ...prev,
      currentPhase: prev.currentPhase + 1,
      completedPhases: [...prev.completedPhases, prev.currentPhase]
    }));
  };

  const updateStats = (newStats) => {
    setGameState(prev => ({
      ...prev,
      stats: { ...prev.stats, ...newStats }
    }));
  };

  const addScore = (points) => {
    setGameState(prev => ({
      ...prev,
      score: prev.score + points
    }));
  };

  const updateFatigue = (amount) => {
    setGameState(prev => ({
      ...prev,
      fatigue: Math.max(0, Math.min(100, prev.fatigue + amount))
    }));
  };

  const updateHealth = (amount) => {
    setGameState(prev => ({
      ...prev,
      health: Math.max(0, Math.min(100, prev.health + amount))
    }));
  };

  const updatePerformance = (amount) => {
    setGameState(prev => ({
      ...prev,
      performance: Math.max(0, Math.min(100, prev.performance + amount))
    }));
  };

  const makeDecision = (decision) => {
    setGameState(prev => ({
      ...prev,
      decisions: [...prev.decisions, {
        phase: prev.currentPhase,
        decision,
        timestamp: Date.now()
      }]
    }));
  };

  const addAchievement = (achievement) => {
    setGameState(prev => {
      if (prev.achievements.includes(achievement)) return prev;
      return {
        ...prev,
        achievements: [...prev.achievements, achievement]
      };
    });
  };

  const resetGame = () => {
    setGameState(INITIAL_STATE);
    localStorage.removeItem('sportscan360_save');
  };

  const value = {
    gameState,
    startGame,
    nextPhase,
    updateStats,
    addScore,
    updateFatigue,
    updateHealth,
    updatePerformance,
    makeDecision,
    addAchievement,
    resetGame
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};