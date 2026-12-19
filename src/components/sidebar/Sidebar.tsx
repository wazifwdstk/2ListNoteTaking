import React from 'react';
import './Sidebar.css';
import {Search, Star, Heart, Trash2} from "lucide-react";

const Sidebar = () => {
    return (
        <div className= "sidebar glass">
            <h2 style={{padding: '0.5rem 1 rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            <Star size={24} color= 'var(--primary)' /> 2List App
            </h2>

            <button className="sidebar-btn" type="button">
                <Search size={20} />
                <span>All Notes</span>
            </button>

            <button className="sidebar-btn" type="button">
                <Heart size={20} />
                <span>Favourites</span>
            </button>

            <button className="sidebar-btn" type="button">
                <Trash2 size={20} />
                <span>Trash</span>
            </button>
        </div>
    );
};

export default Sidebar;