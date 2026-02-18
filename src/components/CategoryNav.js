import React from 'react';
import { CATEGORIES } from '../utils/constants';

const CategoryNav = ({ activeCategory, setCategory }) => (
  <div className="categories">
    <button 
      className={`cat ${activeCategory === 'custom' ? 'active' : ''}`} 
      onClick={() => setCategory('custom')}
      data-cat="custom"
    >
      ✎ My Feed
    </button>
    
    {CATEGORIES.map(c => (
      <button 
        key={c} 
        className={`cat ${activeCategory === c ? 'active' : ''}`} 
        onClick={() => setCategory(c)}
      >
        {c}
      </button>
    ))}
    
    <button 
      className={`cat ${activeCategory === 'bookmarks' ? 'active' : ''}`} 
      onClick={() => setCategory('bookmarks')}
      data-cat="bookmarks"
    >
      ★ Saved
    </button>
  </div>
);

export default CategoryNav;