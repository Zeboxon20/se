import React from 'react';
import HeaderStats from './companents/HeaderStats';
import MainHamster from './companents/MainHamster';
import FooterMenu from './companents/FooterMenu';
const App = () => {
  return (
    <div className="container">
      <HeaderStats />
      <MainHamster />
      <FooterMenu />
    </div>
  );
}

export default App;