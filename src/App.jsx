import { useState, useEffect } from 'react';
import Login from './components/Auth/Login';
import CharacterSelection from './components/CharacterSelection/CharacterSelection';
import Dashboard from './components/Dashboard/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [currentScreen, setCurrentScreen] = useState('login');

  useEffect(() => {
    const savedUser = localStorage.getItem('cpns_user');
    const savedJob = localStorage.getItem('cpns_job');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      if (savedJob) {
        setSelectedJob(JSON.parse(savedJob));
        setCurrentScreen('dashboard');
      } else {
        setCurrentScreen('character-selection');
      }
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('cpns_user', JSON.stringify(userData));
    setCurrentScreen('character-selection');
  };

  const handleRegisterSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('cpns_user', JSON.stringify(userData));
    setCurrentScreen('character-selection');
  };

  const handleCharacterSelect = (job) => {
    setSelectedJob(job);
    localStorage.setItem('cpns_job', JSON.stringify(job));
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedJob(null);
    localStorage.removeItem('cpns_user');
    localStorage.removeItem('cpns_job');
    setCurrentScreen('login');
  };

  return (
    <div className="App">
      {currentScreen === 'login' && (
        <Login 
          onLoginSuccess={handleLoginSuccess}
          onRegisterSuccess={handleRegisterSuccess}
        />
      )}
      
      {currentScreen === 'character-selection' && (
        <CharacterSelection 
          onCharacterSelect={handleCharacterSelect}
        />
      )}
      
      {currentScreen === 'dashboard' && user && selectedJob && (
        <Dashboard 
          user={user}
          selectedJob={selectedJob}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;
