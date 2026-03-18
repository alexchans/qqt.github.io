import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.jpg';

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      <section className="hero" style={{ 
        minHeight: '80vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        textAlign: 'center',
        padding: '30px 20px 60px'
      }}>
        <div className="container" style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Simple Clean Logo */}
          <div style={{
            width: '180px',
            height: '180px',
            marginBottom: '40px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }}>
            <img src={logoImg} alt="祈青棠 Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
          </div>

          <h1 style={{ fontSize: '3rem', marginBottom: '16px', fontWeight: '700' }}>
            祈青棠
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', marginBottom: '50px', lineHeight: '1.8', maxWidth: '600px' }}>
            致力于打造高品质的游戏陪伴与竞技体验平台。我们以专业的服务与真诚的态度，为您的每一场对局保驾护航。
          </p>

          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/companions" style={{ 
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              padding: '14px 32px', fontSize: '1rem', 
              background: '#222', color: '#fff', 
              borderRadius: '8px', border: '1px solid #333',
              fontWeight: '600', transition: 'background 0.2s', textDecoration: 'none' 
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#333'}
            onMouseLeave={e => e.currentTarget.style.background = '#222'}
            >
              挑选陪陪
            </Link>
            
            <a href="https://www.xiaohongshu.com/user/profile/646238d40000000012037f42?xsec_token=ABlmPgClwBimKUEZqQ9wj3vQ6I2JfSJ8xe8u0P3EfRjUI=&xsec_source=pc_note" target="_blank" rel="noopener noreferrer" 
               style={{ 
                 display: 'inline-flex', alignItems: 'center', gap: '8px', 
                 padding: '14px 32px', fontSize: '1rem', 
                 background: '#ff2442', color: '#fff', 
                 borderRadius: '8px', fontWeight: '600', transition: 'opacity 0.2s, transform 0.2s', textDecoration: 'none'
               }}
               onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-2px)' }}
               onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              关注小红书
            </a>

            <a href="https://discord.gg/gXusxMesyD" target="_blank" rel="noopener noreferrer" 
               style={{ 
                 display: 'inline-flex', alignItems: 'center', gap: '10px', 
                 padding: '14px 32px', fontSize: '1rem', 
                 background: '#5865F2', color: '#fff', 
                 borderRadius: '8px', fontWeight: '600', transition: 'opacity 0.2s, transform 0.2s', textDecoration: 'none'
               }}
               onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-2px)' }}
               onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              {/* Discord SVG Logo */}
              <svg width="22" height="22" viewBox="0 0 127.14 96.36" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M107.7 8.07A105.15 105.15 0 0 0 81.47 0a72.06 72.06 0 0 0-3.36 6.83 97.68 97.68 0 0 0-29.08 0A72.37 72.37 0 0 0 45.67 0a105.46 105.46 0 0 0-26.23 8.07C2.04 33.84-2.43 60.56.9 86.86a105.8 105.8 0 0 0 32.1 16.33 77.7 77.7 0 0 0 6.89-11.23 68.42 68.42 0 0 1-10.85-5.18c.91-.66 1.8-1.34 2.66-2a75.57 75.57 0 0 0 64.32 0c.86.66 1.75 1.34 2.66 2a68.42 68.42 0 0 1-10.85 5.18 77.7 77.7 0 0 0 6.89 11.23 105.8 105.8 0 0 0 32.1-16.33c4.14-29.4-4.82-53-19.12-78.79zM42.68 65.59c-5.36 0-9.76-4.9-9.76-10.93s4.34-10.93 9.76-10.93 9.82 4.9 9.76 10.93c0 6.03-4.4 10.93-9.76 10.93zm41.78 0c-5.36 0-9.76-4.9-9.76-10.93s4.34-10.93 9.76-10.93 9.82 4.9 9.76 10.93c0 6.03-4.4 10.93-9.76 10.93z" />
              </svg>
              加入 Discord
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
