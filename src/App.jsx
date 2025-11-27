import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatInterface from './components/ChatInterface';
import AssessmentInterface from './components/AssessmentInterface';
import SuccessScreen from './components/SuccessScreen';
import LandingScreen from './components/LandingScreen';
import './App.css';

function App() {
  const [view, setView] = useState('landing'); // landing, chat, assessment, success
  const [claimData, setClaimData] = useState(null);
  const [isEmergency, setIsEmergency] = useState(false);

  const handleStart = (emergencyMode = false) => {
    setIsEmergency(emergencyMode);
    setView('chat');
  };

  return (
    <div className="app-container">
      <div className="mobile-frame">
        <AnimatePresence mode="wait">
          {view === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              style={{ width: '100%', height: '100%' }}
            >
              <LandingScreen onStart={handleStart} />
            </motion.div>
          )}
          {view === 'chat' && (
            <ChatInterface
              key="chat"
              onLinkClick={() => setView('assessment')}
              isEmergency={isEmergency}
            />
          )}
          {view === 'assessment' && (
            <AssessmentInterface
              key="assessment"
              onComplete={(data) => {
                setClaimData(data);
                setView('success');
              }}
            />
          )}
          {view === 'success' && (
            <SuccessScreen key="success" data={claimData} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
