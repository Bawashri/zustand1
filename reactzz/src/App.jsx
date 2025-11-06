import React from 'react';
import { useUserStore } from './Store';
import './App.css'

const App = () => {
  const username = useUserStore((state) => state.username);
  const setUsername = useUserStore((state) => state.setUsername);

  return (
    <div className='app'>
      <h2>Zustand Global Username</h2>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter username"
      />
      <h3>Hello, {username || 'Guest'}!</h3>
      <p>Profile Section: Logged in as <b>{username || 'Guest'}</b></p>
      
    </div>
  );
};

export default App;
