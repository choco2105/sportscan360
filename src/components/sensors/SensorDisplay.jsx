import { Heart, Wind, Gauge, Ruler, Activity } from 'lucide-react';
import './SensorDisplay.css';

const SensorDisplay = ({ stats }) => {
  const sensors = [
    {
      id: 'heartRate',
      icon: <Heart />,
      label: 'Frecuencia Cardíaca',
      value: stats.heartRate,
      unit: 'bpm',
      color: 'danger',
      min: 60,
      max: 200
    },
    {
      id: 'oxygen',
      icon: <Wind />,
      label: 'Oxigenación',
      value: stats.oxygen,
      unit: '%',
      color: 'info',
      min: 90,
      max: 100
    },
    {
      id: 'speed',
      icon: <Gauge />,
      label: 'Velocidad',
      value: stats.speed,
      unit: 'km/h',
      color: 'primary',
      min: 0,
      max: 30
    },
    {
      id: 'angle',
      icon: <Ruler />,
      label: 'Ángulo',
      value: stats.angle,
      unit: '°',
      color: 'warning',
      min: 0,
      max: 180
    },
    {
      id: 'technique',
      icon: <Activity />,
      label: 'Técnica',
      value: stats.technique,
      unit: '%',
      color: 'success',
      min: 0,
      max: 100
    }
  ];

  const getStatusColor = (sensor) => {
    const percentage = ((sensor.value - sensor.min) / (sensor.max - sensor.min)) * 100;
    
    if (sensor.id === 'heartRate') {
      if (sensor.value > 180) return 'critical';
      if (sensor.value > 160) return 'warning';
      return 'normal';
    }
    
    if (sensor.id === 'oxygen') {
      if (sensor.value < 93) return 'critical';
      if (sensor.value < 95) return 'warning';
      return 'normal';
    }
    
    if (percentage >= 70) return 'optimal';
    if (percentage >= 40) return 'normal';
    return 'low';
  };

  return (
    <div className="sensor-grid">
      {sensors.map((sensor) => (
        <div key={sensor.id} className={`sensor-card sensor-${getStatusColor(sensor)}`}>
          <div className="sensor-icon">
            {sensor.icon}
          </div>
          <div className="sensor-content">
            <div className="sensor-label">{sensor.label}</div>
            <div className="sensor-value">
              {sensor.value}
              <span className="sensor-unit">{sensor.unit}</span>
            </div>
          </div>
          <div className="sensor-pulse"></div>
        </div>
      ))}
    </div>
  );
};

export default SensorDisplay;