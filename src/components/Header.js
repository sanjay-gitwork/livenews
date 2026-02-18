import React from 'react';

const Header = ({ onLogoClick, searchTerm, setSearchTerm, onRefresh, loading, view }) => (
  <header>
    <h1 onClick={onLogoClick}>📰 Live News Hub</h1>
    <div className="search-wrapper">
      <span className="search-icon">🔍</span>
      <input 
        type="text" className="search-input" placeholder="Search headlines..." 
        value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
        disabled={view === 'sources'}
      />
    </div>
    {view !== 'sources' && (
      <button className="refresh" onClick={onRefresh} disabled={loading}>
        {loading ? <span className="spinner"></span> : <span style={{marginRight:5}}>↻</span>}
        {loading ? 'Loading' : 'Refresh'}
      </button>
    )}
  </header>
);

export default Header;