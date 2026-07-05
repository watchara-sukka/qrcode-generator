import type { Metadata } from "next";
import { Outfit, Montserrat } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "เครื่องมือสร้าง QR Code | Beautiful QR Code Generator",
  description: "สร้าง QR Code สวยๆ ด้วยตัวคุณเอง เปลี่ยนสี ใส่กรอบข้อความล้อมรอบ ดาวน์โหลดไฟล์ PNG หรือ SVG เวกเตอร์คุณภาพสูงได้ฟรี รองรับทุกอุปกรณ์",
  keywords: "qrcode, qr code generator, สร้าง qr code, ทำ qr code, qr code wifi, qr code vcard, svg qr code, png qr code",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${outfit.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
