import React from 'react';
import { QRStyle } from '../types';

interface StyleControlsProps {
  styleData: QRStyle;
  setStyleData: React.Dispatch<React.SetStateAction<QRStyle>>;
}

export default function StyleControls({ styleData, setStyleData }: StyleControlsProps) {
  
  const handleColorChange = (name: 'foregroundColor' | 'backgroundColor', value: string) => {
    setStyleData(prev => ({ ...prev, [name]: value }));
  };

  const handleMarginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStyleData(prev => ({ ...prev, margin: parseInt(e.target.value) || 0 }));
  };

  const handleECLChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStyleData(prev => ({ 
      ...prev, 
      errorCorrectionLevel: e.target.value as 'L' | 'M' | 'Q' | 'H' 
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
      <h3 className="section-title">ปรับแต่งรูปแบบ QR Code</h3>
      
      <div className="controls-grid">
        {/* Foreground Color */}
        <div className="form-group">
          <label>สีจุด QR Code (Foreground)</label>
          <div className="color-picker-container">
            <div className="color-input-wrapper">
              <input
                type="color"
                value={styleData.foregroundColor}
                onChange={(e) => handleColorChange('foregroundColor', e.target.value)}
              />
            </div>
            <span className="color-hex">{styleData.foregroundColor.toUpperCase()}</span>
          </div>
        </div>

        {/* Background Color */}
        <div className="form-group">
          <label>สีพื้นหลัง QR (Background)</label>
          <div className="color-picker-container">
            <div className="color-input-wrapper">
              <input
                type="color"
                value={styleData.backgroundColor}
                onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
              />
            </div>
            <span className="color-hex">{styleData.backgroundColor.toUpperCase()}</span>
          </div>
        </div>
      </div>

      <div className="controls-grid">
        {/* Margin Slider */}
        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label htmlFor="margin-range">ระยะขอบ QR Code</label>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {styleData.margin} px
            </span>
          </div>
          <input
            id="margin-range"
            type="range"
            min="0"
            max="10"
            step="1"
            value={styleData.margin}
            onChange={handleMarginChange}
          />
        </div>

        {/* Error Correction Level */}
        <div className="form-group">
          <label htmlFor="ecl">ระดับความทนทานต่อความเสียหาย (ECL)</label>
          <select
            id="ecl"
            value={styleData.errorCorrectionLevel}
            onChange={handleECLChange}
          >
            <option value="L">Low (7% recovery) - สำหรับขนาดเล็กสุด</option>
            <option value="M">Medium (15% recovery) - ปานกลาง</option>
            <option value="Q">Quartile (25% recovery) - สำหรับสภาพแวดล้อมเลอะง่าย</option>
            <option value="H">High (30% recovery) - แนะนำเมื่อใช้กรอบ/ข้อความ</option>
          </select>
        </div>
      </div>
    </div>
  );
}
