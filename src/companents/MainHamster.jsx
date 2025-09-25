
import React, { useState, useEffect } from 'react';

const COINS_KEY = 'hamster_coins';

const   MainHamster = () => {
  const [coins, setCoins] = useState(() => {
    const saved = localStorage.getItem(COINS_KEY);
    return saved ? parseInt(saved, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem(COINS_KEY, coins);
  }, [coins]);

  const handleHamsterClick = () => {
    setCoins(coins + 1);
  };

  return (
    <div>
      <div className="coins">
        <img src="/public/Group 9.png" alt="coin" className="coin-icon" />
        <span className="coin-value">{coins.toLocaleString()}</span>
      </div>
      <div className="hamster-img">
        <img
          src="/public/Group 24.png"
          alt="hamster"
          style={{ cursor: 'pointer' }}
          onClick={handleHamsterClick}
        />
      </div>
    </div>
  );
};

export default MainHamster;