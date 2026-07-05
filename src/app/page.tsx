import React from 'react';
import QRCodeGenerator from '../components/QRCodeGenerator';

export default function Home() {
  return (
    <>
      <header className="header">
        <h1>Vibrant QR Code Generator</h1>
        <p>สร้าง QR Code สวยสดใส ออกแบบกรอบข้อความรอบรูป และดาวน์โหลด PNG / SVG คุณภาพสูงฟรี</p>
      </header>

      <main style={{ width: '100%' }}>
        <QRCodeGenerator />
      </main>

      <footer>
        <p>
          พัฒนาด้วย Next.js และ Canvas API | © {new Date().getFullYear()} {" "}
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            QR Generator Project
          </a>
        </p>
      </footer>
    </>
  );
}
