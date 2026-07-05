import React from 'react';
import { QRInputType, URLInput, TextInput, WiFiInput, vCardInput } from '../types';

interface TabInputProps {
  activeTab: QRInputType;
  setActiveTab: (tab: QRInputType) => void;
  urlData: URLInput;
  setUrlData: React.Dispatch<React.SetStateAction<URLInput>>;
  textData: TextInput;
  setTextData: React.Dispatch<React.SetStateAction<TextInput>>;
  wifiData: WiFiInput;
  setWifiData: React.Dispatch<React.SetStateAction<WiFiInput>>;
  vcardData: vCardInput;
  setVcardData: React.Dispatch<React.SetStateAction<vCardInput>>;
}

export default function TabInput({
  activeTab,
  setActiveTab,
  urlData,
  setUrlData,
  textData,
  setTextData,
  wifiData,
  setWifiData,
  vcardData,
  setVcardData,
}: TabInputProps) {

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUrlData({ url: e.target.value });
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTextData({ text: e.target.value });
  };

  const handleWifiChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setWifiData(prev => ({ ...prev, [name]: checked }));
    } else {
      setWifiData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleVcardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setVcardData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Tab Navigation */}
      <div className="tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'url' ? 'active' : ''}`}
          onClick={() => setActiveTab('url')}
        >
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <span>URL</span>
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'text' ? 'active' : ''}`}
          onClick={() => setActiveTab('text')}
        >
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          <span>ข้อความ</span>
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'wifi' ? 'active' : ''}`}
          onClick={() => setActiveTab('wifi')}
        >
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M5 12.55a11 11 0 0 1 14.08 0" />
            <path d="M1.42 9a16 16 0 0 1 21.16 0" />
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
            <line x1="12" y1="20" x2="12.01" y2="20" strokeWidth="3" />
          </svg>
          <span>WiFi</span>
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'vcard' ? 'active' : ''}`}
          onClick={() => setActiveTab('vcard')}
        >
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span>นามบัตร</span>
        </button>
      </div>

      {/* Inputs rendering based on active tab */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        {activeTab === 'url' && (
          <div className="form-group">
            <label htmlFor="url">ลิ้งก์ปลายทาง (URL)</label>
            <input
              id="url"
              type="url"
              value={urlData.url}
              onChange={handleUrlChange}
              placeholder="https://example.com"
              required
            />
          </div>
        )}

        {activeTab === 'text' && (
          <div className="form-group">
            <label htmlFor="text">ป้อนข้อความของคุณ</label>
            <textarea
              id="text"
              value={textData.text}
              onChange={handleTextChange}
              placeholder="พิมพ์ข้อความที่คุณต้องการแปลงเป็น QR Code ที่นี่..."
              required
            />
          </div>
        )}

        {activeTab === 'wifi' && (
          <>
            <div className="form-group">
              <label htmlFor="ssid">ชื่อเครือข่าย WiFi (SSID)</label>
              <input
                id="ssid"
                name="ssid"
                type="text"
                value={wifiData.ssid}
                onChange={handleWifiChange}
                placeholder="WiFi SSID"
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password">รหัสผ่าน WiFi</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={wifiData.password || ''}
                  onChange={handleWifiChange}
                  placeholder="รหัสผ่าน WiFi (ถ้ามี)"
                  disabled={wifiData.networkType === 'none'}
                />
              </div>
              <div className="form-group">
                <label htmlFor="networkType">ความปลอดภัย</label>
                <select
                  id="networkType"
                  name="networkType"
                  value={wifiData.networkType}
                  onChange={handleWifiChange}
                >
                  <option value="WPA">WPA / WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="none">ไม่มีรหัสผ่าน (เปิดสาธารณะ)</option>
                </select>
              </div>
            </div>
            <div className="switch-wrapper">
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                ซ่อนชื่อเครือข่าย (Hidden SSID)
              </span>
              <label className="switch">
                <input
                  type="checkbox"
                  name="hidden"
                  checked={wifiData.hidden}
                  onChange={handleWifiChange}
                />
                <span className="slider"></span>
              </label>
            </div>
          </>
        )}

        {activeTab === 'vcard' && (
          <>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">ชื่อจริง</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={vcardData.firstName}
                  onChange={handleVcardChange}
                  placeholder="สมชาย"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">นามสกุล</label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={vcardData.lastName}
                  onChange={handleVcardChange}
                  placeholder="รักดี"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="organization">บริษัท / องค์กร</label>
                <input
                  id="organization"
                  name="organization"
                  type="text"
                  value={vcardData.organization || ''}
                  onChange={handleVcardChange}
                  placeholder="บริษัท ไอคอนเน็กซ์ จำกัด"
                />
              </div>
              <div className="form-group">
                <label htmlFor="title">ตำแหน่ง</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={vcardData.title || ''}
                  onChange={handleVcardChange}
                  placeholder="Full Stack Developer"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">เบอร์โทรศัพท์</label>
                <input
                  id="phone"
                  name="phone"
                  type="text"
                  value={vcardData.phone || ''}
                  onChange={handleVcardChange}
                  placeholder="0891234567"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">อีเมล</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={vcardData.email || ''}
                  onChange={handleVcardChange}
                  placeholder="somchai@example.com"
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="vcardUrl">เว็บไซต์ (URL)</label>
              <input
                id="vcardUrl"
                name="url"
                type="url"
                value={vcardData.url || ''}
                onChange={handleVcardChange}
                placeholder="https://somchai.me"
              />
            </div>
            <div className="form-group">
              <label htmlFor="address">ที่อยู่</label>
              <input
                id="address"
                name="address"
                type="text"
                value={vcardData.address || ''}
                onChange={handleVcardChange}
                placeholder="กรุงเทพฯ ประเทศไทย"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
