import React, { useState } from 'react';
import './App.css';
import TicketForm from './components/TicketForm/TicketForm';
import TicketList from './components/TicketList/TicketList';
import Stats from './components/Stats/Stats';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTicketCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Support Ticket System</h1>
      </header>
      <div className="container">
        <div className="main-content">
          <TicketForm onTicketCreated={handleTicketCreated} />
          <Stats refreshTrigger={refreshTrigger} />
          <TicketList refreshTrigger={refreshTrigger} />
        </div>
      </div>
    </div>
  );
}

export default App;
