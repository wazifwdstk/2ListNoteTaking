import React from 'react';
import './Sidebar.css';
import {Search, Star, Heart, Trash2, Sun, Download, Moon} from "lucide-react";

const Sidebar = ({theme, toggleTheme, activeTab, setActiveTab, exportNotes }) => {
    return (
        <div className= "sidebar glass">
            <h2 style={{padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            <Star size={24} color= 'var(--primary)' /> 2List App
            </h2>

            <button
                className={`sidebar-btn ${activeTab === 'notes' ? 'active' : ''}`}
                type="button"
                onClick={() => setActiveTab('notes')}
            >
                <Search size={20} />
                <span>All Notes</span>
            </button>

            <button
                className={`sidebar-btn ${activeTab === 'favourites' ? 'active' : ''}`}
                type="button"
                onClick={() => setActiveTab('favourites')}
            >
                <Heart size={20} />
                <span>Favourites</span>
            </button>

            <button
                className={`sidebar-btn ${activeTab === 'trash' ? 'active' : ''}`}
                type="button"
                onClick={() => setActiveTab('trash')}
            >
                <Trash2 size={20} />
                <span>Trash</span>
            </button>

            <div style= {{marginTop: 'auto', display: 'flex', gap: '1rem', justifyContent: 'center'}}>
                <button 
                    className="icon-btn" 
                    onClick={toggleTheme}
                    title = 'Toggle Theme'>
                    {theme === 'dark' ? <Sun size={20}/> : <Moon size={20} />}
                </button>

                <button className="icon-btn" onClick={exportNotes}title = 'Export Notes JSON'>
                    <Download size={20} />
                </button>
            </div>
        </div>     
    );
};

export default Sidebar;