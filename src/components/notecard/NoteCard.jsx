import React from 'react';
import './NoteCard.css';
import { ArchiveRestore, Pin, Star, Trash2 } from 'lucide-react';

const NoteCard = () => {
    return (
        <div className="note-card glass glass-card">
            <div className="note-header">
                <div className="note-title">Morning Walk</div>
                <div style={{display: 'flex', gap:'0.25rem'}}>
                <button className="icon-btn" style={{padding:'4px'}}>
                    <Pin size={16} />
                </button>

                <button className="icon-btn" style={{padding:'4px'}}>
                    <Star size={16} />
                </button>

                <button className="icon-btn" style={{padding:'4px'}}>
                    <Trash2 size={16} />
                </button>

                <button className="icon-btn" style={{padding:'4px'}}>
                    <ArchiveRestore size={16} />
                </button>

                <button className="icon-btn" style={{padding:'4px'}}>
                    <Trash2 size={16} color='var(--danger)' />
                </button>
                </div>
            </div>

            <div className="note-content">
                walk at 6:00 am for 30 minutes
            </div>

            <div className="note-footer">
                <span>{"today"}</span>
            </div>
        </div>
    )
}

export default NoteCard;