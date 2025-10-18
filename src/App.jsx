import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GameProvider } from './contexts/GameContext';
import Welcome from './pages/Welcome';
import RoleSelection from './pages/RoleSelection';
import Tutorial from './pages/Tutorial';
import Phase1 from './pages/Phase1';
import Phase2 from './pages/Phase2';
import Phase3 from './pages/Phase3';
import Phase4 from './pages/Phase4';
import Phase5 from './pages/Phase5';
import Summary from './pages/Summary';

function App() {
  return (
    <GameProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/role-selection" element={<RoleSelection />} />
          <Route path="/tutorial" element={<Tutorial />} />
          <Route path="/game/phase1" element={<Phase1 />} />
          <Route path="/game/phase2" element={<Phase2 />} />
          <Route path="/game/phase3" element={<Phase3 />} />
          <Route path="/game/phase4" element={<Phase4 />} />
          <Route path="/game/phase5" element={<Phase5 />} />
          <Route path="/summary" element={<Summary />} />
        </Routes>
      </Router>
    </GameProvider>
  );
}

export default App;