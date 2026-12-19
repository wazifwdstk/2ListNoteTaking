import React from 'react';
import './NoteList.css';
import { ArchiveRestore, Pin, Star, Trash2 } from 'lucide-react';
import NoteCard from '../notecard/NoteCard';

const NoteList = () => {
    return (
        <div className="note-grid">
            <NoteCard />
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-color)', opacity: '0.5', marginTop: '2rem' }}>
                No notes found.
            </div>
        </div>
    )
}

export default NoteList;