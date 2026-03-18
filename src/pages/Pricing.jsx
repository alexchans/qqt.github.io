import React from 'react';
import priceImg from '../assets/images/price.jpg';

const Pricing = () => {
  return (
    <div className="pricing-page container animate-fade-in" style={{ padding: '20px 24px 100px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        <div style={{ width: '100%', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
          <img 
            src={priceImg} 
            alt="祈青棠价格表" 
            style={{ width: '100%', height: 'auto', display: 'block' }}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
};

export default Pricing;
