import React from 'react';

const FilterBar = ({ articles, activeSources, setActiveSources, onViewSources }) => {
  const sourcesInContent = [...new Set(articles.map(a => 
    new URL(a.link).hostname.replace("www.", "").split('.')[0].toUpperCase()
  ))];

  return (
    <div className="filters">
      <span className="filter-label">Sources:</span>
      {sourcesInContent.map(source => (
        <button 
          key={source}
          className={`source-chip ${activeSources.includes(source) ? 'active' : ''}`}
          onClick={() => setActiveSources(prev => prev.includes(source) ? prev.filter(s => s !== source) : [...prev, source])}
        >
          {source}
        </button>
      ))}
      <button className="manage-btn" onClick={onViewSources}>⚙ Manage Feeds</button>
    </div>
  );
};

export default FilterBar;