import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './home.css';

// ตรวจสอบ Path: ถอย 2 ชั้นเพื่อไปหาโฟลเดอร์ assets
import mooping from '../../assets/moo3.png';     
import mooping1 from '../../assets/moo1.png';
import mooping2 from '../../assets/moo2.png';

const Home = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');

  const recommendedMenu = [
    { id: 1, name: 'หมูปิ้งนมสด', price: 10, image: mooping1 },
    { id: 2, name: 'หมูปิ้งสไปซี่', price: 10, image: mooping2 },
  ];

  return (
    <div className="main-wrapper">
      <div className="container">
        <header className="header">
          <img src={mooping} alt="Header" className="header-bg" />
          <div className="header-overlay">
            <div className="header-content">
              <button className="back-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M15 18L9 12L15 6" />
                </svg>
              </button>
              <h1 className="shop-name">หมูปิ้ง อ่าวอุดม</h1>
            </div>
          </div>
        </header>

        <main className="content-card">
          <div className="top-bar">
            <div className="tab-section">
              <h2 className="tab-title">เมนูและราคา</h2>
              <div className="tab-underline"></div>
            </div>
            <div className="search-container">
              <input 
                type="text" 
                placeholder="Search" 
                className="search-input" 
                onChange={(e) => setSearchText(e.target.value)} 
              />
            </div>
          </div>

          <section className="menu-section">
            <h3 className="section-title">เมนูแนะนำ</h3>
            <div className="menu-grid">
              {recommendedMenu.map((item) => (
                <div key={item.id} className="menu-item" onClick={() => navigate('/dashboard')}>
                  <div className="menu-img-wrapper">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="menu-info">
                    <span className="menu-name">{item.name}</span>
                    <span className="menu-price">{item.price}฿</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Home;