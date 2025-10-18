// Simulador realista de sensores biométricos

export const calculateHeartRate = (intensity, fatigue, baseHR = 70) => {
  // intensity: 0-100
  // fatigue: 0-100
  const intensityFactor = (intensity / 100) * 130; // 0-130 bpm adicional
  const fatigueFactor = (fatigue / 100) * 20; // 0-20 bpm adicional por fatiga
  const randomVariation = (Math.random() - 0.5) * 5; // Variación natural
  
  const hr = baseHR + intensityFactor + fatigueFactor + randomVariation;
  return Math.round(Math.max(60, Math.min(200, hr)));
};

export const calculateOxygen = (heartRate, altitude = 0) => {
  // Simulación de SpO2
  const baseO2 = 100;
  const hrFactor = heartRate > 180 ? (heartRate - 180) * 0.1 : 0;
  const altitudeFactor = altitude * 0.01;
  const randomVariation = (Math.random() - 0.5) * 1;
  
  const o2 = baseO2 - hrFactor - altitudeFactor + randomVariation;
  return Math.round(Math.max(90, Math.min(100, o2)));
};

export const calculateSpeed = (exercise, technique, fatigue) => {
  // exercise: 'sprint', 'jog', 'walk', 'rest'
  // technique: 0-100
  // fatigue: 0-100
  
  const baseSpeeds = {
    sprint: 25,
    jog: 10,
    walk: 5,
    rest: 0
  };
  
  const baseSpeed = baseSpeeds[exercise] || 0;
  const techniqueFactor = (technique / 100);
  const fatigueFactor = 1 - (fatigue / 200); // Reduce hasta 50% con fatiga máxima
  const randomVariation = (Math.random() - 0.5) * 2;
  
  const speed = baseSpeed * techniqueFactor * fatigueFactor + randomVariation;
  return Math.max(0, parseFloat(speed.toFixed(1)));
};

export const calculateAngle = (movement, technique) => {
  // Simula ángulos de articulaciones
  const baseAngles = {
    knee: 90,
    elbow: 90,
    hip: 120,
    shoulder: 90
  };
  
  const baseAngle = baseAngles[movement] || 90;
  const techniqueFactor = (technique / 100) * 30; // Hasta 30° de variación
  const randomVariation = (Math.random() - 0.5) * 10;
  
  const angle = baseAngle + techniqueFactor + randomVariation;
  return Math.round(Math.max(0, Math.min(180, angle)));
};

export const calculateFatigueAccumulation = (intensity, duration, recovery) => {
  // intensity: 0-100
  // duration: minutos
  // recovery: nivel de recuperación del atleta (0-100)
  
  const intensityFactor = intensity / 10;
  const durationFactor = duration * 2;
  const recoveryFactor = (100 - recovery) / 10;
  
  const fatigueIncrease = intensityFactor + durationFactor - recoveryFactor;
  return Math.max(0, fatigueIncrease);
};

export const assessInjuryRisk = (fatigue, health, heartRate) => {
  // Retorna nivel de riesgo: 'low', 'medium', 'high', 'critical'
  let riskScore = 0;
  
  if (fatigue > 70) riskScore += 3;
  else if (fatigue > 50) riskScore += 2;
  else if (fatigue > 30) riskScore += 1;
  
  if (health < 50) riskScore += 3;
  else if (health < 70) riskScore += 2;
  else if (health < 85) riskScore += 1;
  
  if (heartRate > 180) riskScore += 3;
  else if (heartRate > 160) riskScore += 2;
  else if (heartRate > 140) riskScore += 1;
  
  if (riskScore >= 7) return 'critical';
  if (riskScore >= 5) return 'high';
  if (riskScore >= 3) return 'medium';
  return 'low';
};

export const generateRecommendation = (stats, fatigue, health) => {
  const { heartRate, oxygen, technique } = stats;
  const risk = assessInjuryRisk(fatigue, health, heartRate);
  
  const recommendations = {
    critical: [
      "⚠️ DETENER INMEDIATAMENTE el entrenamiento",
      "🏥 Riesgo crítico de lesión detectado",
      "💤 Requiere descanso prolongado (24-48h)",
      "🩺 Considerar evaluación médica"
    ],
    high: [
      "⚠️ Reducir intensidad inmediatamente",
      "🔄 Cambiar a ejercicios de baja intensidad",
      "💧 Hidratación urgente necesaria",
      "⏸️ Pausas frecuentes recomendadas"
    ],
    medium: [
      "⚡ Monitorear de cerca las señales vitales",
      "🔄 Considerar reducir intensidad",
      "💪 Técnica requiere ajustes",
      "⏱️ No extender la sesión más de 10 minutos"
    ],
    low: [
      "✅ Condiciones óptimas para entrenar",
      "📈 Puede incrementar intensidad gradualmente",
      "💪 Excelente estado físico",
      "🎯 Continuar con el plan establecido"
    ]
  };
  
  return recommendations[risk];
};