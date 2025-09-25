import React from 'react';

const FooterMenu = () => (
  <div>
    <div className="boost-row">
      <span className="energy">
        <img src="/public/Vector.png" alt="energy" className="energy-icon" />
        6500 / 6500
      </span>
      <span className="boost">Boost</span>
    </div>
    <div className="menu-row">
      <div className="menu-item">
        <img src="/public/Union.png" alt="Exchange" />
        <span>Exchange</span>
      </div>
      <div className="menu-item">
        <img src="/public/Group.png" alt="Mine" />
        <span>Mine</span>
      </div>
      <div className="menu-item">
        <img src="/public/Group (1).png" alt="Friends" />
        <span>Friends</span>
      </div>
      <div className="menu-item">
        <img src="/public/Group 8.png" alt="Earn" />
        <span>Earn</span>
      </div>
      <div className="menu-item">
        <img src="/public/tanga.png" alt="Airdrop" />
        <span>Airdrop</span>
      </div>
    </div>
  </div>
);

export default FooterMenu;