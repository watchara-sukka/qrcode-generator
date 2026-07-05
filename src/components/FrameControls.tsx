import React from 'react';
import { QRFrame, QRFrameStyle } from '../types';

interface FrameControlsProps {
  frameData: QRFrame;
  setFrameData: React.Dispatch<React.SetStateAction<QRFrame>>;
}

export default function FrameControls({ frameData, setFrameData }: FrameControlsProps) {

  const handleStyleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFrameData(prev => ({ ...prev, style: e.target.value as QRFrameStyle }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFrameData(prev => ({ ...prev, [name]: value }));
  };

  const handleColorChange = (name: 'backgroundColor' | 'textColor', value: string) => {
    setFrameData(prev => ({ ...prev, [name]: value }));
  };

  const handleFontSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFrameData(prev => ({ ...prev, fontSize: parseInt(e.target.value) || 12 }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
      <h3 className="section-title">กรอบรูปและข้อความรอบ QR Code</h3>

      <div className="controls-grid">
        {/* Frame Style Select */}
        <div className="form-group">
          <label htmlFor="frame-style">เลือกรูปแบบกรอบ</label>
          <select
            id="frame-style"
            value={frameData.style}
            onChange={handleStyleChange}
          >
            <option value="none">ไม่มีกรอบ (เฉพาะ QR Code เท่านั้น)</option>
            <option value="bottom-banner">แบนเนอร์ด้านล่าง (Bottom Banner)</option>
            <option value="top-bottom">แบนเนอร์ด้านบนและล่าง (Top & Bottom Banner)</option>
            <option value="border-badge">กรอบขอบหนาพร้อมชื่อ (Border Badge)</option>
          </select>
        </div>

        {/* Frame Text */}
        <div className="form-group">
          <label htmlFor="frame-text">ข้อความในกรอบ</label>
          <input
            id="frame-text"
            name="text"
            type="text"
            value={frameData.text}
            onChange={handleInputChange}
            placeholder="เช่น SCAN ME, JOIN WIFI, ติดต่อฉัน"
            disabled={frameData.style === 'none'}
          />
        </div>
      </div>

      {frameData.style !== 'none' && (
        <>
          <div className="controls-grid">
            {/* Frame Background Color */}
            <div className="form-group">
              <label>สีพื้นหลังของกรอบ</label>
              <div className="color-picker-container">
                <div className="color-input-wrapper">
                  <input
                    type="color"
                    value={frameData.backgroundColor}
                    onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
                  />
                </div>
                <span className="color-hex">{frameData.backgroundColor.toUpperCase()}</span>
              </div>
            </div>

            {/* Frame Text Color */}
            <div className="form-group">
              <label>สีตัวอักษรของกรอบ</label>
              <div className="color-picker-container">
                <div className="color-input-wrapper">
                  <input
                    type="color"
                    value={frameData.textColor}
                    onChange={(e) => handleColorChange('textColor', e.target.value)}
                  />
                </div>
                <span className="color-hex">{frameData.textColor.toUpperCase()}</span>
              </div>
            </div>
          </div>

          <div className="controls-grid">
            {/* Font Family Selector */}
            <div className="form-group">
              <label htmlFor="fontName">รูปแบบฟอนต์บนกรอบ</label>
              <select
                id="fontName"
                name="fontName"
                value={frameData.fontName}
                onChange={handleInputChange}
              >
                <option value="Outfit">Outfit (โมเดิร์น โค้งมน)</option>
                <option value="Montserrat">Montserrat (เรขาคณิต แข็งแรง)</option>
                <option value="sans-serif">System Sans (ฟอนต์ระบบทั่วไป)</option>
                <option value="monospace">Monospace (อักษรความกว้างเท่ากัน)</option>
              </select>
            </div>

            {/* Font Size Range */}
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label htmlFor="fontSize">ขนาดตัวอักษรบนกรอบ</label>
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {frameData.fontSize} px
                </span>
              </div>
              <input
                id="fontSize"
                type="range"
                min="10"
                max="36"
                step="1"
                value={frameData.fontSize}
                onChange={handleFontSizeChange}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
