import React from 'react';
import './NoteList.css';
import NoteCard from '../notecard/NoteCard';

const NoteList = ({
    notes,
    setEditingNote,
    toggleStatus,
    moveToTrash,
    restoreFromTrash,
    deleteForver
}) => {
    return (
        <div className="note-grid">
            {
                notes.map(note => (
                    <NoteCard
                        key={note.id}
                        note={note}
                        setEditingNote={setEditingNote}
                        toggleStatus={toggleStatus}
                        moveToTrash={moveToTrash}
                        restoreFromTrash={restoreFromTrash}
                        deleteForver={deleteForver}
                    />
                ))
            }
            {
                notes.length === 0 && (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-color)', opacity: '0.5', marginTop: '2rem' }}>
                        No notes found.
                    </div>
                )
            }
        </div>
    )
}

export default NoteList;