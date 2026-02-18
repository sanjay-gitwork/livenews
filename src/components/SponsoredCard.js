import React from 'react';
import { SPONSORED_ADS } from '../utils/constants';

const SponsoredCard = ({ index, label }) => {
  const ad = SPONSORED_ADS[index % SPONSORED_ADS.length];
  return (
    <div className="card sponsored">
      <div>
        <div className="meta">
          <span>{label}</span>
          <span style={{opacity:0.6}}>Promoted</span>
        </div>
        <h3>{ad.title}</h3>
        <p>{ad.desc}</p>
      </div>
      <div className="actions">
        <a className="read" href={ad.link} target="_blank" rel="noreferrer">Learn More →</a>
      </div>
    </div>
  );
};

export default SponsoredCard;