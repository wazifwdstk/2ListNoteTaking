import React from 'react';
import './Editor-Modal.css';
import { Check, Copy, X } from 'lucide-react';

const EditorModal = () => {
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
                
            </div>
        </div>
    </div>
    )
}

export default EditorModal;