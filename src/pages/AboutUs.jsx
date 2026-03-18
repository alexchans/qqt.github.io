import React from 'react';
import { Shield, Heart, Zap } from 'lucide-react';

// Import all member images from the about-us folder
import doudouImg from '../assets/images/about-us/副团-豆豆.jpg';
import wanImg from '../assets/images/about-us/团长-菀.jpg';
import huixingImg from '../assets/images/about-us/招待-彗星.jpg';
import yingImg from '../assets/images/about-us/招待-莹.jpg';
import qingjiuImg from '../assets/images/about-us/财务-清酒.jpg';

const teamMembers = [
  { id: 1, name: '菀', role: '团长', image: wanImg, color: '#ffd700' },
  { id: 2, name: '豆豆', role: '副团', image: doudouImg, color: '#ff7eb3' },
  { id: 3, name: '清酒', role: '财务', image: qingjiuImg, color: '#00e5ff' },
  { id: 4, name: '彗星', role: '招待', image: huixingImg, color: '#a855f7' },
  { id: 5, name: '莹', role: '招待', image: yingImg, color: '#00fa9a' }
];

const developers = ['Alex Chen', 'DIfeng Liu', 'Zheyu Jin'];

const AboutUs = () => {
  return (
    <div className="about-page container animate-fade-in" style={{ padding: '60px 24px 100px' }}>
      
      {/* Overview / Introduction Section */}
      <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px', margin: '0 auto 80px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '24px', fontWeight: '700' }}>关于祈青棠</h1>
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'left', lineHeight: '1.8' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
            祈青棠致力于打造高品质的游戏陪伴与竞技体验平台。我们专注于 《王者荣耀国际服》 陪玩服务，汇聚来自 北美、亚洲、欧洲 等多个地区的优质陪玩成员，涵盖 娱乐陪伴、技术教学、顶尖实力玩家 等多种类型，致力于为每一位老板提供稳定、专业且愉快的游戏体验。
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
            无论您是想在轻松的氛围中享受游戏乐趣，还是希望在高水平对局中提升技术、冲击更高段位，祈青棠都将以 专业的服务体系、优质的陪玩资源以及真诚的态度，为您的每一场游戏保驾护航。我们始终相信，好的陪伴不仅是技术，更是体验与态度。
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
            未来，祈青棠也将持续拓展更多热门游戏服务，包括 《三角洲行动》《VALORANT（瓦罗兰特）》 等项目，为全球玩家提供更加多元化的高端游戏陪伴体验。
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-text-primary)', fontWeight: '500', textAlign: 'center', marginTop: '30px' }}>
            祈青棠用心服务每一位老板，让每一局游戏都值得期待。
          </p>
        </div>
      </div>

      {/* Team Members Section */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '40px', fontWeight: '600' }}>团队成员</h2>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px', maxWidth: '1200px', margin: '0 auto' }}>
          {teamMembers.map(member => (
            <div key={member.id} className="glass-panel" style={{ width: '220px', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = `0 10px 25px ${member.color}30`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-glass)';
              }}
            >
              <div style={{ width: '140px', height: '140px', borderRadius: '50%', overflow: 'hidden', marginBottom: '16px', border: `3px solid ${member.color}` }}>
                <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" decoding="async" />
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '4px', color: 'var(--color-text-primary)' }}>{member.name}</h3>
              <p style={{ fontSize: '0.9rem', color: member.color, fontWeight: '500' }}>{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Developer Credits Section */}
      <div style={{ textAlign: 'center', marginTop: '100px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '60px' }}>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '12px', letterSpacing: '1px' }}>WEBSITE DEVELOPERS</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          {developers.map((dev, index) => (
            <React.Fragment key={index}>
              <span style={{ color: 'var(--color-text-secondary)', fontWeight: '500' }}>{dev}</span>
              {index < developers.length - 1 && <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>}
            </React.Fragment>
          ))}
        </div>
      </div>

    </div>
  );
};

export default AboutUs;
