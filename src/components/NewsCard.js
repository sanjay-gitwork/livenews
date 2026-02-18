import React from 'react';
import { getSource, timeAgo } from '../utils/helpers';

const NewsCard = ({ item, isBookmarked, onBookmark, onDelete }) => (
  <div className="card">
    <div>
      <div className="meta">
        <span>{getSource(item.link)}</span>
        <span className="time">{timeAgo(item.pubDate)}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.description.length > 150 ? item.description.substring(0, 150) + "..." : item.description}</p>
    </div>
    <div className="actions">
      <a className="read" href={item.link} target="_blank" rel="noreferrer">Read Article →</a>
      <div className="iconBtns">
        <button 
          className={`iconBtn ${isBookmarked ? 'bookmarked' : ''}`} 
          onClick={() => onBookmark(item)}>★</button>
        <button className="iconBtn" onClick={() => onDelete(item.link)}>✕</button>
      </div>
    </div>
  </div>
);

export default NewsCard;