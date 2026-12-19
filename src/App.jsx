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

  const moveToTrash = (e, id) => {
    e.stopPropogation();
    setNotes(prev => prev.map(n => n.id === id ? {...n, trash: true, pinned: false, favourite: false}: n ));
  }

  const deleteForver = (e, id ) => {
    e.stopPropogation();
    setNotes(prev => prev.filter(n => n.id !== id));
  }

  const exportNotes = () => {
    const dataStr = "data:text/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(notes))
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "notes-export.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }

  const filterNotes = useMemo(() => {
    return notes.filter(note => {
      if(archiveTab === 'notes') return !note.trash;
      if(archiveTab === 'favourite') return !note.trash && note.favourite;
      if(archiveTab === 'trash') return note.trash;
      return true; 
    }).filter(note => {
      if(!searchQuery) return true;
      const lowerQ = searchQuery.toLowerCase();
      return note.title.toLowerCase().includes(lowerQ) ||
          note.content.toLowerCase().includes(lowerQ) ||
          note.tags.some( t=> t.toLowerCase().includes(lowerQ));  
    }).sort((a, b) =>{
      if(a.pinned !== b.pinned) return b.pinned ? 1 : -1;
      return new Date(b.date) - new Date(a.Date);
    });
  }, [notes, activetab, searchQuery]);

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
    {
      editingNote && (
        <EditorModal
          note={note}
          onSave = {saveNote}
          onClose = {() => setEditingNote(null)}
         /> 
        )
    }
    </div>
  );
}

export default App;
