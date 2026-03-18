import React from 'react';
import { Routes, Route, HashRouter } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Companions from './pages/Companions';
import AboutUs from './pages/AboutUs';
import './index.css';

// Using HashRouter for GitHub Pages compatibility since it doesn't support HTML5 history API as easily out of the box
function App() {
  return (
    <HashRouter>
      <div className="app-container">
        <NavBar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/companions" element={<Companions />}>
              <Route path=":category" element={<Companions />} />
            </Route>
          </Routes>
        </main>
        
        <footer style={{ borderTop: '1px solid var(--color-glass-border)', padding: '40px 24px', textAlign: 'center', marginTop: '60px' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            © {new Date().getFullYear()} 祈青棠. All rights reserved. 陪你度过每一次完美的开黑旅程。
          </p>
        </footer>
      </div>
    </HashRouter>
  );
}

export default App;
