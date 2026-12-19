import React, { useEffect } from 'react';
import Sidebar from './components/sidebar/Sidebar';
import Header from './components/header/Header';
import NoteList from './components/notelist/NoteList';
import EditorModal from './components/editor-modal/Editor-Modal';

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
      <Header />
      <NoteList />
    </div>
    
    <EditorModal />
  </div>
  );
}

export default App;
