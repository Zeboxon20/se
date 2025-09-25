import React from 'react';

const HeaderStats = () => (
  <div>
    <div className="header">Hamster Kombat</div>
    <div className="stats-row">
      <div className="stat-box">
        <span>Earn per tap</span>
        <div className="stat-value">+12</div>
      </div>
      <div className="stat-box">
        <span>Coins to level up</span>
        <div className="stat-value">10 M</div>
      </div>
      <div className="stat-box">
        <span>Profit per hour</span>
        <div className="stat-value">+636</div>
      </div>
    </div>
  </div>
);

export default HeaderStats;