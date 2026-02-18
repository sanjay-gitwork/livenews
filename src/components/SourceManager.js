import React, { useState } from 'react';

const SourceManager = ({ allSources, myFeedUrls, customSources, onToggle, onAddCustom, onRemoveCustom, onSave }) => {
  const [newUrl, setNewUrl] = useState('');
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState('Tech');

  const categories = [...new Set(allSources.map(s => s.cat))];

  return (
    <div className="source-selector">
      <h2 style={{color:'white', marginBottom:'10px'}}>Manage Your Feed</h2>
      
      {/* Add Form */}
      <div className="add-source-box">
        <div className="input-group">
          <label>RSS URL</label>
          <input className="add-input" value={newUrl} onChange={e=>setNewUrl(e.target.value)} placeholder="https://site.com/rss" />
        </div>
        <div className="input-group">
          <label>Name</label>
          <input className="add-input" value={newName} onChange={e=>setNewName(e.target.value)} placeholder="e.g. My Blog" />
        </div>
        <div className="input-group" style={{flex:0}}>
          <label>Category</label>
          <select className="add-select" value={newCat} onChange={e=>setNewCat(e.target.value)}>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
            <option value="Other">Other</option>
          </select>
        </div>
        <button className="add-btn-small" onClick={() => onAddCustom(newUrl, newName, newCat)}>+ Add</button>
      </div>

      {/* Grid List */}
      <div id="selector-list">
        {categories.map(cat => (
          <div className="source-group" key={cat}>
            <h4>{cat}</h4>
            <div className="source-grid">
              {allSources.filter(s => s.cat === cat).map(s => {
                const isCustom = customSources.some(c => c.url === s.url);
                const isChecked = myFeedUrls.includes(s.url);
                return (
                  <label className="checkbox-item" key={s.url}>
                    <div style={{display:'flex', alignItems:'center', overflow:'hidden'}}>
                      <input type="checkbox" checked={isChecked} onChange={() => onToggle(s.url)} />
                      <span style={{whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>
                        {s.name} {isCustom && <small style={{color:'var(--accent)'}}>(Custom)</small>}
                      </span>
                    </div>
                    {isCustom && (
                      <button className="del-custom" onClick={(e) => { e.preventDefault(); onRemoveCustom(s.url); }}>✕</button>
                    )}
                  </label>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      <button className="save-btn" onClick={onSave}>Save Changes & View News</button>
    </div>
  );
};

export default SourceManager;