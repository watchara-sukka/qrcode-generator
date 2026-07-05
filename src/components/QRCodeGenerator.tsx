'use client';

import React, { useState, useEffect } from 'react';
import TabInput from './TabInput';
import StyleControls from './StyleControls';
import FrameControls from './FrameControls';
import PreviewPanel from './PreviewPanel';
import { QRInputType, URLInput, TextInput, WiFiInput, vCardInput, QRStyle, QRFrame } from '../types';

export default function QRCodeGenerator() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeTab, setActiveTab] = useState<QRInputType>('url');

  // Input Data States
  const [urlData, setUrlData] = useState<URLInput>({ url: 'https://github.com' });
  const [textData, setTextData] = useState<TextInput>({ text: '' });
  const [wifiData, setWifiData] = useState<WiFiInput>({
    ssid: '',
    password: '',
    networkType: 'WPA',
    hidden: false,
  });
  const [vcardData, setVcardData] = useState<vCardInput>({
    firstName: '',
    lastName: '',
    organization: '',
    title: '',
    phone: '',
    email: '',
    url: '',
    address: '',
  });

  // QR Code style settings
  const [qrStyle, setQrStyle] = useState<QRStyle>({
    foregroundColor: '#4f46e5', // Indigo
    backgroundColor: '#ffffff', // White
    margin: 4,
    errorCorrectionLevel: 'H', // Use High by default to allow frame overlays safely
  });

  // Framing settings
  const [qrFrame, setQrFrame] = useState<QRFrame>({
    style: 'none',
    text: 'สแกนฉัน',
    backgroundColor: '#4f46e5',
    textColor: '#ffffff',
    fontName: 'Outfit',
    fontSize: 18,
  });

  // Dynamic QR Code raw value based on selected tab
  const [qrValue, setQrValue] = useState<string>('https://github.com');

  // Effect to toggle theme in DOM dataset
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Update raw QR value whenever forms change
  useEffect(() => {
    let value = '';

    switch (activeTab) {
      case 'url':
        value = urlData.url.trim() || 'https://github.com';
        break;
      case 'text':
        value = textData.text || 'พิมพ์ข้อความของคุณ';
        break;
      case 'wifi':
        if (!wifiData.ssid) {
          value = 'WIFI:S:WiFi_Network;T:WPA;P:password;;';
        } else {
          const auth = wifiData.networkType === 'none' ? '' : wifiData.networkType;
          value = `WIFI:S:${wifiData.ssid};T:${auth};P:${wifiData.password || ''};H:${wifiData.hidden ? 'true' : 'false'};;`;
        }
        break;
      case 'vcard':
        if (!vcardData.firstName && !vcardData.lastName) {
          value = 'BEGIN:VCARD\nVERSION:3.0\nFN:สมชาย รักดี\nEND:VCARD';
        } else {
          value = [
            'BEGIN:VCARD',
            'VERSION:3.0',
            `N:${vcardData.lastName || ''};${vcardData.firstName || ''};;;`,
            `FN:${vcardData.firstName || ''} ${vcardData.lastName || ''}`.trim(),
            vcardData.organization ? `ORG:${vcardData.organization}` : '',
            vcardData.title ? `TITLE:${vcardData.title}` : '',
            vcardData.phone ? `TEL;TYPE=CELL:${vcardData.phone}` : '',
            vcardData.email ? `EMAIL;TYPE=INTERNET:${vcardData.email}` : '',
            vcardData.url ? `URL:${vcardData.url}` : '',
            vcardData.address ? `ADR;TYPE=WORK:;;${vcardData.address};;;;` : '',
            'END:VCARD'
          ].filter(Boolean).join('\n');
        }
        break;
      default:
        value = '';
    }

    setQrValue(value);
  }, [activeTab, urlData, textData, wifiData, vcardData]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-container">
      {/* Theme Toggle Button */}
      <button 
        type="button" 
        className="theme-toggle" 
        onClick={toggleTheme}
        aria-label="Toggle Theme"
      >
        {theme === 'dark' ? (
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        ) : (
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </button>

      {/* Main Grid Layout */}
      <div className="generator-grid">
        {/* Left Side: Controls Panel */}
        <div className="card">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>ป้อนข้อมูลสำหรับสร้าง QR Code</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              เลือกแท็บรูปแบบข้อมูลด้านล่าง ป้อนรายละเอียด และปรับเปลี่ยนหน้าตาได้ตามใจชอบ
            </p>
          </div>

          <TabInput
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            urlData={urlData}
            setUrlData={setUrlData}
            textData={textData}
            setTextData={setTextData}
            wifiData={wifiData}
            setWifiData={setWifiData}
            vcardData={vcardData}
            setVcardData={setVcardData}
          />

          <hr style={{ border: 'none', borderBottom: '1px solid var(--input-border)', margin: '0.5rem 0' }} />

          <StyleControls 
            styleData={qrStyle} 
            setStyleData={setQrStyle} 
          />

          <hr style={{ border: 'none', borderBottom: '1px solid var(--input-border)', margin: '0.5rem 0' }} />

          <FrameControls 
            frameData={qrFrame} 
            setFrameData={setQrFrame} 
          />
        </div>

        {/* Right Side: Live Preview and Download Panel */}
        <div className="card" style={{ justifyContent: 'center', alignItems: 'center', minHeight: '450px' }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>ตัวอย่างผลลัพธ์</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              รูปภาพตัวอย่างสเกลตามสไตล์ที่คุณกำหนด
            </p>
          </div>

          <PreviewPanel 
            qrValue={qrValue} 
            qrStyle={qrStyle} 
            frame={qrFrame} 
          />

          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', maxWidth: '300px' }}>
            * คำแนะนำ: สำหรับการสแกนที่รวดเร็ว ควรปรับสีบาร์โค้ด (Foreground) ให้มีสีเข้มกว่าสีพื้นหลัง (Background) เสมอ
          </p>
        </div>
      </div>
    </div>
  );
}
