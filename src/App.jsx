import React, { useEffect, useState } from 'react';
import Sidebar from './components/sidebar/Sidebar';
import Header from './components/header/Header';
import NoteList from './components/notelist/NoteList';
import EditorModal from './components/editor-modal/Editor-Modal';

const App = () => {
  const [notes, setNotes] = useState(() =>{
    const saved = localStorage.getItem('notes-app-data');
    return saved ? JSON.parse(saved): [];
  });

  const [theme, setTheme] = React.useState( () => {
    return localStorage.getItem('note-theme') || 'dark'
});

  const [activetab, setActiveTab] = useState('notes');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNote, setEditingNote] = useState(null);

  const toggleTheme = () => setTheme(t => t=== 'dark' ? 'light' : 'dark');

  useEffect(()=> {
    localStorage.setItem("notes-app-data", JSON.stringify(notes));
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('note-theme', theme);
  }, [theme]);

  const createNote = () => {
    const newNote = {
      id: Date.now().toString(),
      title: '',
      content: ' ',
      color: COLORS[0],
      pinned: false,
      favourite: false,
      trash: false,
      tags: [],
      date: new Date().toString()
    };
    setEditingNote(newNote);
  }

  const saveNote = (note) => {
    setNotes(prev => {
      const exists = prev.find( n => n.id === note.id);
      if(exists){
        return prev.map(n => n.id === note.id ? note : n);
      }
      return [note, ...prev];
    });
    setEditingNote(null);
  }

  const toggleStatus = (e, id, field) => {
    e.stopPropogation();
    setNotes(prev => prev.map(n => n.id === id ?
      {...n, [field]: ln[field]} : n
    ));
  }

  const moveToTrash = 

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
    
    /*<EditorModal />*/
  </div>
  );
}

export default App;
