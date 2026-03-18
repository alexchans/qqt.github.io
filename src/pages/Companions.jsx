import React from 'react';
import { useParams, Link } from 'react-router-dom';

import entertainmentImg from '../assets/images/陪陪/娱乐/001.jpg';
import technicalImg from '../assets/images/陪陪/技术/001.jpg';
import topImg from '../assets/images/陪陪/顶尖/001.jpg';

// Import 头牌 images
import toupaiYuleImg from '../assets/images/陪陪/头牌/娱乐.jpg';
import toupaiJishuImg from '../assets/images/陪陪/头牌/技术.jpg';

const companionsData = [
  { id: 1, name: '初夏', category: 'entertainment', imgColor: '#ff758c', image: entertainmentImg },
  { id: 2, name: '锋影', category: 'technical', imgColor: '#007bff', image: technicalImg },
  { id: 3, name: '无心', category: 'top', imgColor: '#ffd700', image: topImg },
];

const toupaiData = [
  { id: 't2', name: '技术头牌', category: '头牌', imgColor: '#007bff', image: toupaiJishuImg },
  { id: 't1', name: '娱乐头牌', category: '头牌', imgColor: '#ff758c', image: toupaiYuleImg },
];

const categoryTitles = {
  top: '顶尖陪',
  technical: '技术陪',
  entertainment: '娱乐陪'
};

const categoryDescriptions = {
  top: '无解的操作与意识，享受被职业大神带飞的极致快感',
  technical: '靠谱的实力派选手，高效上分的绝佳保障',
  entertainment: '有趣的灵魂万里挑一，为您拉满情绪与游戏氛围'
};

const Companions = () => {
  const { category } = useParams();
  
  // Filter by category if specified, otherwise show the exclusive TouPai
  const displayedCompanions = category 
    ? companionsData.filter(c => c.category === category)
    : toupaiData;

  return (
    <div className="companions-page container animate-fade-in" style={{ padding: '20px 24px 100px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          marginBottom: '16px', 
          fontWeight: '700',
          color: category === 'top' ? '#ffd700' : category === 'technical' ? '#007bff' : category === 'entertainment' ? '#ff758c' : 'var(--color-text-primary)'
        }}>
          {category ? categoryTitles[category] : '全部陪陪'}
        </h1>
        <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)' }}>
          {category ? categoryDescriptions[category] : '选择您心仪的游戏伙伴'}
        </p>
        
        {!category && (
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '30px' }}>
            <Link to="/companions/top" className="btn-secondary" style={{ borderColor: '#a855f7', color: '#a855f7' }}>顶尖陪</Link>
            <Link to="/companions/technical" className="btn-secondary" style={{ borderColor: '#007bff', color: '#007bff' }}>技术陪</Link>
            <Link to="/companions/entertainment" className="btn-secondary" style={{ borderColor: '#ff7eb3', color: '#ff7eb3' }}>娱乐陪</Link>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px', maxWidth: '1300px', margin: '0 auto' }}>
        {displayedCompanions.length > 0 ? (
          displayedCompanions.map(person => (
            <div key={person.id} className="glass-panel" style={{ 
              width: '100%', 
              maxWidth: !category ? '600px' : '380px', 
              flex: !category ? '1 1 500px' : '1 1 350px', 
              overflow: 'hidden', 
              padding: '0', 
              display: 'flex', 
              flexDirection: 'column', 
              transition: 'transform 0.3s ease, box-shadow 0.3s ease' 
            }} 
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = `0 10px 30px ${person.imgColor}40`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-glass)';
              }}
            >
              {/* Actual Image Render - Acting as the full card */}
              <div style={{ width: '100%', height: 'auto', position: 'relative', overflow: 'hidden' }}>
                <img src={person.image} alt={person.name} 
                  loading="lazy" 
                  decoding="async"
                  style={{ width: '100%', height: 'auto', display: 'block', transition: 'transform 0.5s ease', cursor: 'pointer' }} 
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'} 
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} 
                />
              </div>
            </div>
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px', color: 'var(--color-text-muted)' }}>
            <h3>暂无陪陪数据发布</h3>
            <p style={{ marginTop: '10px' }}>更多优质陪陪陆续入驻中，敬请期待！</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Companions;
