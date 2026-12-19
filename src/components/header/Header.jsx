import React from 'react';
import './Header.css';
import { Search, Plus } from 'lucide-react';

const Header = () => {
    return (
        <div className="header">
            <div className="search-bar">
                <Search size ={18} opacity={0.6} />
                <input 
                    type="text" placeholder='Search Notes...' 
                />
            </div>

            <button className= "create-btn sidebar-btn active">
                <Plus size={20}/>
                <span>New Note</span>
            </button>

        </div>
    )
}

export default Header;