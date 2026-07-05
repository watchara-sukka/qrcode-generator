export type QRInputType = 'url' | 'text' | 'wifi' | 'vcard';

export interface URLInput {
  url: string;
}

export interface TextInput {
  text: string;
}

export interface WiFiInput {
  ssid: string;
  password?: string;
  networkType: 'WEP' | 'WPA' | 'none';
  hidden: boolean;
}

export interface vCardInput {
  firstName: string;
  lastName: string;
  organization?: string;
  title?: string;
  phone?: string;
  email?: string;
  url?: string;
  address?: string;
}

export interface QRStyle {
  foregroundColor: string;
  backgroundColor: string;
  margin: number;
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
}

export type QRFrameStyle = 'none' | 'bottom-banner' | 'top-bottom' | 'border-badge';

export interface QRFrame {
  style: QRFrameStyle;
  text: string;
  backgroundColor: string;
  textColor: string;
  fontName: string;
  fontSize: number;
}
