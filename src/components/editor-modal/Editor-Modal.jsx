import React, { useState } from 'react';
import './Editor-Modal.css';
import { Check, Copy, Palette, Tag as TagIcon, X } from 'lucide-react';
import { COLORS } from '../../utils/constant';

const EditorModal = ({note: initialNote, onSave, onClose}) => {
        const [note, setNote] = useState({...initialNote});
        const [tagInput, setTagInput] = useState('');

        const handleChange = (field, value) => {
            setNote(prev =>({...prev, [field]: value, date: new Date().toISOString()}));

        };
    const addTag = (e) => {
        if(e.key === 'Enter' && tagInput.trim()){
            e.preventDefault();
            if(!note.tags.includes(tagInput.trim())){
                handleChange('tags', [...note.tags, tagInput.trim()]);
            }
            setTagInput("");
        }   
    }

    const removeTag = (tag) => {
        handleChange('tags', note.tags.filter(t => t !== tag))
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(`${note.title}\n\n${note.content}`);
    }
    return (
    <div className="modal-overlay">
        <div 
            className="editor-modal glass"
            style={{ background: note.color }}
            onClick={e => e.stopPropagation()}
        >
            <div className="editor-header">
                <input 
                     type="text"
                     className="editor-title"
                     placeholder="NoteTitle"
                     value={note.title}
                     onChange = {e => handleChange('title', e.target.value)}
                />
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="icon-btn" title='Copy Note' onClick= {copyToClipboard}>
                        <Copy size={20} />
                    </button>

                    <button className="icon-btn" style={{background: 'var(--success)', color: 'white'}} onClick={() => onSave(note)}>
                        <Check size={20} />
                    </button>

                    <button className="icon-btn" onClick={onClose}>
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
                            className={`colour-circle ${note.color === c ? 'active' : ''}`}
                            style={{ background: c, border: '1px solid var(--text-color)' }}
                            onClick={() => handleChange('color', c)}
                        />
                    ))}
                </div>
                <div style={{ width: '1px', height: '24px', background: 'var(--glass-border-color)', margin: '0 0.5rem' }}/>

                <TagIcon size={16} opacity={0.6} />

                <div className="tags-row" style={{ flex: 1}}>
                    {
                        note.tags.map(tag => (
                            <span key={tag} className="tags" style ={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                #{tag}
                                <X size={12} cursor="pointer" onClick={() => removeTag(tag)}/>
                            </span>
                        ))
                    }

                    <input
                        type="text"
                        placeholder="Add tag..."
                        value={tagInput}
                        onChange={e => setTagInput(e.target.value)}
                        onKeyDown={addTag}
                        style={{background: 'transparent', border: 'none', outline: 'none', color: 'inherit'}}
                    />
                </div>
            </div>
            <textarea
                className="editor-content"
                placeholder="Type your note here..."
                autoFocus
                value={note.content}
                onChange={e => handleChange('content', e.target.value)}
            />
        </div>
    </div>
    )
}

export default EditorModal;