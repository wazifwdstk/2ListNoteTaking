import React from 'react';
import './NoteCard.css';
import { ArchiveRestore, Pin, Star, Trash2 } from 'lucide-react';

const NoteCard = ({
    note,
    setEditingNote,
    toggleStatus,
    moveToTrash,
    restoreFromTrash,
    deleteForver
}) => {
    return (
        <div className="note-card glass glass-card"
            style={{ background: note.color }}
            onClick={() => setEditingNote(note)}
        >
            <div className="note-header">
                <div className="note-title">{note.title || "Untitled Note"}</div>
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                    {
                        !note.trash && (
                            <>
                                <button className="icon-btn"
                                    style={{ padding: '4px' }}
                                    onClick={(e) => toggleStatus(e, note.id, 'pinned')}
                                    title={note.pinned ? "Unpin" : "Pin"}
                                >
                                    <Pin size={16} fill={note.pinned ? 'currentColor' : 'none'} />
                                </button>

                                <button className="icon-btn"
                                    style={{ padding: '4px' }}
                                    onClick={(e) => toggleStatus(e, note.id, 'favourite')}
                                    title={note.favourite ? "Remove from Favourites" : "Add to Favourites"}
                                >
                                    <Star size={16} fill={note.favourite ? 'currentColor' : 'none'} />
                                </button>

                                <button className="icon-btn"
                                    style={{ padding: '4px' }}
                                    onClick={(e) => moveToTrash(e, note.id)}
                                    title="Move to Trash"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </>
                        )
                    }
                    {
                        note.trash && (
                            <>
                                <button className="icon-btn"
                                    style={{ padding: '4px' }}
                                    onClick={(e) => restoreFromTrash(e, note.id)}
                                    title="Restore"
                                >
                                    <ArchiveRestore size={16} />
                                </button>

                                <button className="icon-btn"
                                    style={{ padding: '4px' }}
                                    onClick={(e) => deleteForver(e, note.id)}
                                    title="Delete Forever"
                                >
                                    <Trash2 size={16} color='var(--danger)' />
                                </button>
                            </>
                        )
                    }
                </div>
            </div>

            <div className="note-content">
                {note.content || "Empty Note..."}
            </div>
            {
                note.tags.length > 0 && (
                    <div className="tags-row">
                        {
                            note.tags.map(tag => (
                                <span key={tag} className="tag">
                                    #{tag}
                                </span>
                            ))
                        }
                    </div>
                )
            }
            <div className="note-footer">
                <span>{new Date(note.date).toLocaleDateString()}</span>
            </div>
        </div>
    )
}

export default NoteCard;
