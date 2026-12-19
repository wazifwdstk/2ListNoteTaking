import React, { useState } from 'react';
import './Editor-Modal.css';
import { Check, Copy, Palette, Tag as TagIcon, X } from 'lucide-react';
import { COLORS } from '../../utils/constant';

const EditorModal = ({note: initialNote, onSave, onClose}) => {
        const [note, setNote] = useState({...initialNote});
        const [tagInputt, seTagInput] = useState('');

        const handleChange = (field, value) => {
            setNote(prev =>({...prev, [field]: value}, date: new Date().toISOString()));

        };
    const addTag = (e) => {
        if(e.key === 'Enter' && tagInput.trim()){
            e.preventDefault();
            if(!note.tags.includes(tagInput.trim()){
                handleChange(tags, [...note.tag, tagInput.trim()]);
            }
            setTagInput("");
        }   
    }

    const removeTag = (tag) => {
        handleChange
    }
    return (
    <div className="modal-overlay">
        <div className="editor-modal glass" style={{ background: 'var(--glass-bg-color)' }}>
            <div className="editor-header">
                <input 
                     type="text"
                     className="editor-title"
                     placeholder="NoteTitle" 
                />
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="icon-btn" title='Copy Note'>
                        <Copy size={20} />
                    </button>

                    <button className="icon-btn" style={{background: 'var(--success)', color: 'white'}}>
                        <Check size={20} />
                    </button>

                    <button className="icon-btn">
                        <X size={20} />
                    </button>
                </div>
            </div>

            <div className="editor-toolbar">
                <Palette size={16} opacity={0.6} />

                <div className="colour-picker">
                    {COLORS.map((c) => (
                        <div
                            key={c}
                            className="colour-circle"
                            style={{ background: c, border: '1px solid var(--text-color)' }}
                        />
                    ))}
                </div>
                <div style={{ width: '1px', height: '24px', background: 'var(--glass-border-color)', margin: '0 0.5rem' }}/>

                <TagIcon size={16} opacity={0.6} />

                <div className="tags-row" style={{ flex: 1}}>
                    <span className="tags" style ={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        Tag
                        <X size={12} cursor="pointer" />
                    </span>

                    <input
                        type="text"
                        placeholder="Add tag..."
                        style={{background: 'transparent', border: 'none', outline: 'none', color: 'inherit'}}
                    />
                </div>
            </div>
            <textarea
                className="editor-content"
                placeholder="Type your note here..."
                autoFocus
            />
        </div>
    </div>
    )
}

export default EditorModal;