import React from 'react';

const Main2 = () => {
    return (
        <div>
            <div class="container">
  <div class="header">Hamster Kombat</div>
  <div class="stats-row">
    <div class="stat-box">
      <span>Earn per tap</span>
      <div class="stat-value">+12</div>
    </div>
    <div class="stat-box">
      <span>Coins to level up</span>
      <div class="stat-value">10 M</div>
    </div>
    <div class="stat-box">
      <span>Profit per hour</span>
      <div class="stat-value">+636</div>
    </div>
  </div>
  <div class="coins">
    <img src="/public/Group 9.png" alt="coin" class="coin-icon" />
    <span class="coin-value">0</span>
  </div>
  <div class="hamster-img">
    <img src="/public/Group 24.png" alt="hamster" style="cursor: pointer;" />
  </div>
  <div class="boost-row">
    <span class="energy">
      <img src="/public/energy.png" alt="energy" class="energy-icon" />
      6500 / 6500
    </span>
    <span class="boost">Boost</span>
  </div>
  <div class="menu-row">
    <div class="menu-item">
      <img src="/public/exchange.png" alt="Exchange" />
      <span>Exchange</span>
    </div>
    <div class="menu-item">
      <img src="/public/mine.png" alt="Mine" />
      <span>Mine</span>
    </div>
    <div class="menu-item">
      <img src="/public/friends.png" alt="Friends" />
      <span>Friends</span>
    </div>
    <div class="menu-item">
      <img src="/public/earn.png" alt="Earn" />
      <span>Earn</span>
    </div>
    <div class="menu-item">
      <img src="/public/airdrop.png" alt="Airdrop" />
      <span>Airdrop</span>
    </div>
  </div>
</div>
        </div>
    );
}

export default Main2;
