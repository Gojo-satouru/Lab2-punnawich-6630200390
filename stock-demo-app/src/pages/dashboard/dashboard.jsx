import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../home/home.css'; 
import mooping1 from '../../assets/moo1.png';

const Dashboard = () => {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState('เกรียมปกติ');
  const options = ['เกรียมน้อย', 'เกรียมปกติ', 'เกรียมมาก'];

  return (
    <div className="main-wrapper">
      <div className="container detail-view">
        <header className="header">
          <img src={mooping1} alt="Product" className="header-bg" />
          <div className="header-overlay">
             <button className="back-btn" onClick={() => navigate('/')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M15 18L9 12L15 6" />
                </svg>
             </button>
             <h1 className="shop-name">หมูปิ้ง อ่าวอุดม</h1>
          </div>
        </header>

        <main className="content-card">
          <h2 className="product-title">หมูปิ้งนมสด</h2>
          <hr className="divider" />
          
          <section className="options-section">
            <div className="options-header">
              <h3 className="option-label">ความเกรียม</h3>
              <p className="option-sub">เลือกได้มากสุด 1 รายการ</p>
            </div>

            <div className="options-list">
              {options.map((opt) => (
                <label key={opt} className="option-item">
                  <input 
                    type="radio"
                    name="doneness"
                    checked={selectedOption === opt}
                    onChange={() => setSelectedOption(opt)}
                  />
                  <span className="opt-text">{opt}</span>
                </label>
              ))}
            </div>
          </section>

          <footer className="footer-action">
            <div className="quantity-control">
              <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <span className="qty-number">{quantity}</span>
              <button className="qty-btn" onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <button className="add-to-cart-btn">ใส่ตะกร้า</button>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;