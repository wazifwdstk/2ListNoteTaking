import React, { useEffect } from 'react';
import Sidebar from './components/sidebar/Sidebar';

const App = () => {

  const [theme, setTheme] = React.useState( () => {
    return localStorage.getItem('note-theme') || 'dark'
});

  const toggleTheme = () => setTheme(t => t=== 'dark' ? 'light' : 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('note-theme', theme);
  }, [theme]);

  return (
    <div className="app-container">
      <Sidebar
      theme={theme}
      toggleTheme={toggleTheme}
    />

    <div className="main-content">
      
    </div>
  </div>
  );
}

export default App;
