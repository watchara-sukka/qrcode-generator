import React, { useRef, useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { QRStyle, QRFrame } from '../types';

interface PreviewPanelProps {
  qrValue: string;
  qrStyle: QRStyle;
  frame: QRFrame;
}

export default function PreviewPanel({ qrValue, qrStyle, frame }: PreviewPanelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  // Helper to draw rounded rectangle on canvas
  const drawRoundedRect = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number
  ) => {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  };

  // Escaping special XML characters for SVG download
  const escapeXml = (unsafe: string) => {
    return unsafe.replace(/[<>&'"]/g, (c) => {
      switch (c) {
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '&': return '&amp;';
        case '\'': return '&apos;';
        case '"': return '&quot;';
        default: return c;
      }
    });
  };

  // Re-draw canvas whenever value, styles, or frames change
  useEffect(() => {
    const drawCanvas = async () => {
      try {
        setError(null);
        const mainCanvas = canvasRef.current;
        if (!mainCanvas) return;

        // 1. Create off-screen canvas to draw the QR code itself
        const tempCanvas = document.createElement('canvas');
        
        // Render QR Code onto temp canvas
        await QRCode.toCanvas(tempCanvas, qrValue || 'Hello', {
          width: 360,
          margin: qrStyle.margin,
          color: {
            dark: qrStyle.foregroundColor,
            light: qrStyle.backgroundColor,
          },
          errorCorrectionLevel: qrStyle.errorCorrectionLevel,
        });

        const ctx = mainCanvas.getContext('2d');
        if (!ctx) return;

        const qrSize = 360;
        let mainWidth = qrSize;
        let mainHeight = qrSize;
        const padding = 24;
        const bannerHeight = 64;
        const borderWidth = 30;

        // Set dimensions based on frame style
        if (frame.style === 'bottom-banner') {
          mainWidth = qrSize + padding * 2;
          mainHeight = qrSize + padding * 2 + bannerHeight;
        } else if (frame.style === 'top-bottom') {
          mainWidth = qrSize + padding * 2;
          mainHeight = qrSize + padding * 2 + bannerHeight * 2;
        } else if (frame.style === 'border-badge') {
          mainWidth = qrSize + borderWidth * 2;
          mainHeight = qrSize + borderWidth * 2;
        }

        // Set main canvas resolution
        mainCanvas.width = mainWidth;
        mainCanvas.height = mainHeight;

        // Clear canvas
        ctx.clearRect(0, 0, mainWidth, mainHeight);

        // 2. Draw Frame Background
        if (frame.style !== 'none') {
          ctx.fillStyle = frame.backgroundColor;
          ctx.beginPath();
          drawRoundedRect(ctx, 0, 0, mainWidth, mainHeight, 24);
          ctx.fill();
        }

        // Determine where to draw the QR code on main canvas
        let qrX = 0;
        let qrY = 0;
        if (frame.style === 'bottom-banner') {
          qrX = padding;
          qrY = padding;
        } else if (frame.style === 'top-bottom') {
          qrX = padding;
          qrY = padding + bannerHeight;
        } else if (frame.style === 'border-badge') {
          qrX = borderWidth;
          qrY = borderWidth;
        }

        // 3. Draw a premium shadow for the QR Code inside the frame
        if (frame.style !== 'none') {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.08)';
          ctx.shadowBlur = 12;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 6;
        }

        // 4. Draw the QR code
        ctx.drawImage(tempCanvas, qrX, qrY, qrSize, qrSize);

        // Reset shadow
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // 5. Draw Frame Text
        if (frame.style !== 'none' && frame.text) {
          ctx.fillStyle = frame.textColor;
          ctx.font = `700 ${frame.fontSize}px var(--font-${frame.fontName.toLowerCase()}, ${frame.fontName})`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          if (frame.style === 'bottom-banner') {
            const textY = qrSize + padding + bannerHeight / 2 + 4;
            ctx.fillText(frame.text, mainWidth / 2, textY);
          } else if (frame.style === 'top-bottom') {
            const textParts = frame.text.split('|');
            const topText = textParts[0].trim();
            const bottomText = (textParts[1] || textParts[0]).trim();

            const topTextY = padding + bannerHeight / 2 + 4;
            const bottomTextY = qrSize + padding + bannerHeight + bannerHeight / 2 + 4;

            ctx.fillText(topText, mainWidth / 2, topTextY);
            ctx.fillText(bottomText, mainWidth / 2, bottomTextY);
          } else if (frame.style === 'border-badge') {
            // Draw Badge background pill
            const badgeHeight = frame.fontSize + 14;
            const textWidth = ctx.measureText(frame.text).width;
            const badgeWidth = Math.max(textWidth + 24, 100);

            const badgeX = (mainWidth - badgeWidth) / 2;
            const badgeY = mainHeight - borderWidth - badgeHeight / 2;

            // Paint pill background
            ctx.fillStyle = qrStyle.foregroundColor;
            ctx.beginPath();
            drawRoundedRect(ctx, badgeX, badgeY, badgeWidth, badgeHeight, badgeHeight / 2);
            ctx.fill();

            // Paint badge text
            ctx.fillStyle = qrStyle.backgroundColor;
            ctx.font = `700 ${frame.fontSize}px var(--font-${frame.fontName.toLowerCase()}, ${frame.fontName})`;
            ctx.fillText(frame.text, mainWidth / 2, badgeY + badgeHeight / 2 + 1);
          }
        }
      } catch (err: any) {
        console.error(err);
        setError('ไม่สามารถเรนเดอร์ QR Code ได้ กรุณาตรวจสอบความยาวข้อมูล');
      }
    };

    drawCanvas();
  }, [qrValue, qrStyle, frame]);

  // Handle PNG Export (High Res)
  const handleExportPNG = () => {
    const mainCanvas = canvasRef.current;
    if (!mainCanvas) return;

    // To export high resolution, we re-draw on a large virtual canvas
    const exportCanvas = document.createElement('canvas');
    const qrSize = 1200; // 1200x1200px for QR Code portion
    let mainWidth = qrSize;
    let mainHeight = qrSize;
    const padding = 80;
    const bannerHeight = 200;
    const borderWidth = 100;

    if (frame.style === 'bottom-banner') {
      mainWidth = qrSize + padding * 2;
      mainHeight = qrSize + padding * 2 + bannerHeight;
    } else if (frame.style === 'top-bottom') {
      mainWidth = qrSize + padding * 2;
      mainHeight = qrSize + padding * 2 + bannerHeight * 2;
    } else if (frame.style === 'border-badge') {
      mainWidth = qrSize + borderWidth * 2;
      mainHeight = qrSize + borderWidth * 2;
    }

    exportCanvas.width = mainWidth;
    exportCanvas.height = mainHeight;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    // Draw high res QR on off-screen
    const tempCanvas = document.createElement('canvas');
    QRCode.toCanvas(tempCanvas, qrValue || 'Hello', {
      width: qrSize,
      margin: qrStyle.margin,
      color: {
        dark: qrStyle.foregroundColor,
        light: qrStyle.backgroundColor,
      },
      errorCorrectionLevel: qrStyle.errorCorrectionLevel,
    }).then(() => {
      // Draw background
      if (frame.style !== 'none') {
        ctx.fillStyle = frame.backgroundColor;
        ctx.beginPath();
        drawRoundedRect(ctx, 0, 0, mainWidth, mainHeight, 60); // proportional rounded corner
        ctx.fill();
      }

      // Positions
      let qrX = 0;
      let qrY = 0;
      if (frame.style === 'bottom-banner') {
        qrX = padding;
        qrY = padding;
      } else if (frame.style === 'top-bottom') {
        qrX = padding;
        qrY = padding + bannerHeight;
      } else if (frame.style === 'border-badge') {
        qrX = borderWidth;
        qrY = borderWidth;
      }

      // Draw QR Code
      ctx.drawImage(tempCanvas, qrX, qrY, qrSize, qrSize);

      // Draw Text (Scaled fonts)
      if (frame.style !== 'none' && frame.text) {
        const scaledFontSize = frame.fontSize * 3.3; // Scale font for high-res
        ctx.fillStyle = frame.textColor;
        ctx.font = `700 ${scaledFontSize}px var(--font-${frame.fontName.toLowerCase()}, ${frame.fontName})`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (frame.style === 'bottom-banner') {
          const textY = qrSize + padding + bannerHeight / 2 + 10;
          ctx.fillText(frame.text, mainWidth / 2, textY);
        } else if (frame.style === 'top-bottom') {
          const textParts = frame.text.split('|');
          const topText = textParts[0].trim();
          const bottomText = (textParts[1] || textParts[0]).trim();

          const topTextY = padding + bannerHeight / 2 + 10;
          const bottomTextY = qrSize + padding + bannerHeight + bannerHeight / 2 + 10;

          ctx.fillText(topText, mainWidth / 2, topTextY);
          ctx.fillText(bottomText, mainWidth / 2, bottomTextY);
        } else if (frame.style === 'border-badge') {
          const badgeHeight = scaledFontSize + 40;
          const textWidth = ctx.measureText(frame.text).width;
          const badgeWidth = Math.max(textWidth + 80, 300);

          const badgeX = (mainWidth - badgeWidth) / 2;
          const badgeY = mainHeight - borderWidth - badgeHeight / 2;

          ctx.fillStyle = qrStyle.foregroundColor;
          ctx.beginPath();
          drawRoundedRect(ctx, badgeX, badgeY, badgeWidth, badgeHeight, badgeHeight / 2);
          ctx.fill();

          ctx.fillStyle = qrStyle.backgroundColor;
          ctx.font = `700 ${scaledFontSize}px var(--font-${frame.fontName.toLowerCase()}, ${frame.fontName})`;
          ctx.fillText(frame.text, mainWidth / 2, badgeY + badgeHeight / 2 + 4);
        }
      }

      // Trigger download
      const link = document.createElement('a');
      link.download = `qrcode_${Date.now()}.png`;
      link.href = exportCanvas.toDataURL('image/png');
      link.click();
    });
  };

  // Handle SVG Export (Vector)
  const handleExportSVG = async () => {
    try {
      // 1. Generate QR Code raw SVG code
      const qrSvgStr = await QRCode.toString(qrValue || 'Hello', {
        type: 'svg',
        margin: qrStyle.margin,
        color: {
          dark: qrStyle.foregroundColor,
          light: qrStyle.backgroundColor,
        },
        errorCorrectionLevel: qrStyle.errorCorrectionLevel,
      });

      if (frame.style === 'none') {
        downloadBlob(qrSvgStr, 'image/svg+xml', `qrcode_${Date.now()}.svg`);
        return;
      }

      // 2. Parse raw SVG to extract internal elements
      const parser = new DOMParser();
      const qrDoc = parser.parseFromString(qrSvgStr, 'image/svg+xml');
      const qrSvgElement = qrDoc.documentElement;
      
      const qrViewBox = qrSvgElement.getAttribute('viewBox') || '0 0 33 33';
      const [, , vbW] = qrViewBox.split(' ').map(Number);

      const qrContents = Array.from(qrSvgElement.childNodes)
        .map(node => {
          const serializer = new XMLSerializer();
          return serializer.serializeToString(node);
        })
        .join('\n');

      // Proportional dimensions matching the canvas aspect ratio
      const qrSize = 360;
      let mainWidth = qrSize;
      let mainHeight = qrSize;
      const padding = 24;
      const bannerHeight = 64;
      const borderWidth = 30;

      if (frame.style === 'bottom-banner') {
        mainWidth = qrSize + padding * 2;
        mainHeight = qrSize + padding * 2 + bannerHeight;
      } else if (frame.style === 'top-bottom') {
        mainWidth = qrSize + padding * 2;
        mainHeight = qrSize + padding * 2 + bannerHeight * 2;
      } else if (frame.style === 'border-badge') {
        mainWidth = qrSize + borderWidth * 2;
        mainHeight = qrSize + borderWidth * 2;
      }

      let qrX = 0;
      let qrY = 0;
      if (frame.style === 'bottom-banner') {
        qrX = padding;
        qrY = padding;
      } else if (frame.style === 'top-bottom') {
        qrX = padding;
        qrY = padding + bannerHeight;
      } else if (frame.style === 'border-badge') {
        qrX = borderWidth;
        qrY = borderWidth;
      }

      // Calculate scale factor
      const scale = qrSize / vbW;

      let svgOutput = `<svg xmlns="http://www.w3.org/2000/svg" width="${mainWidth}" height="${mainHeight}" viewBox="0 0 ${mainWidth} ${mainHeight}">\n`;
      // Draw background frame rect
      svgOutput += `  <rect width="${mainWidth}" height="${mainHeight}" fill="${frame.backgroundColor}" rx="24" />\n`;
      
      // Embed QR code components inside scaled group
      svgOutput += `  <g transform="translate(${qrX}, ${qrY}) scale(${scale})">\n`;
      svgOutput += `    ${qrContents}\n`;
      svgOutput += `  </g>\n`;

      // Draw Text labels
      if (frame.text) {
        const textAnchor = "middle";
        const fontAttr = `font-family="${frame.fontName}, sans-serif" font-size="${frame.fontSize}" font-weight="700"`;

        if (frame.style === 'bottom-banner') {
          const textY = qrSize + padding + bannerHeight / 2 + 5;
          svgOutput += `  <text x="${mainWidth / 2}" y="${textY}" fill="${frame.textColor}" text-anchor="${textAnchor}" ${fontAttr} dominant-baseline="middle">${escapeXml(frame.text)}</text>\n`;
        } else if (frame.style === 'top-bottom') {
          const textParts = frame.text.split('|');
          const topText = textParts[0].trim();
          const bottomText = (textParts[1] || textParts[0]).trim();

          const topTextY = padding + bannerHeight / 2 + 5;
          const bottomTextY = qrSize + padding + bannerHeight + bannerHeight / 2 + 5;

          svgOutput += `  <text x="${mainWidth / 2}" y="${topTextY}" fill="${frame.textColor}" text-anchor="${textAnchor}" ${fontAttr} dominant-baseline="middle">${escapeXml(topText)}</text>\n`;
          svgOutput += `  <text x="${mainWidth / 2}" y="${bottomTextY}" fill="${frame.textColor}" text-anchor="${textAnchor}" ${fontAttr} dominant-baseline="middle">${escapeXml(bottomText)}</text>\n`;
        } else if (frame.style === 'border-badge') {
          const badgeHeight = frame.fontSize + 14;
          const charWidth = frame.fontSize * 0.6; // rough character width estimate
          const badgeWidth = Math.max(frame.text.length * charWidth + 24, 100);
          const badgeX = (mainWidth - badgeWidth) / 2;
          const badgeY = mainHeight - borderWidth - badgeHeight / 2;
          const badgeRy = badgeHeight / 2;

          svgOutput += `  <rect x="${badgeX}" y="${badgeY}" width="${badgeWidth}" height="${badgeHeight}" rx="${badgeRy}" ry="${badgeRy}" fill="${qrStyle.foregroundColor}" />\n`;
          svgOutput += `  <text x="${mainWidth / 2}" y="${badgeY + badgeHeight / 2 + 2}" fill="${qrStyle.backgroundColor}" text-anchor="${textAnchor}" ${fontAttr} dominant-baseline="middle">${escapeXml(frame.text)}</text>\n`;
        }
      }

      svgOutput += `</svg>`;

      downloadBlob(svgOutput, 'image/svg+xml', `qrcode_${Date.now()}.svg`);
    } catch (err) {
      console.error(err);
      setError('ไม่สามารถส่งออก SVG ได้');
    }
  };

  // Helper download blob trigger
  const downloadBlob = (content: string, contentType: string, filename: string) => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="preview-container">
      {error ? (
        <div style={{ color: 'var(--danger)', fontWeight: 'bold', textAlign: 'center', padding: '1rem' }}>
          {error}
        </div>
      ) : (
        <div className="canvas-wrapper">
          <canvas ref={canvasRef} />
        </div>
      )}

      <div className="btn-group">
        <button type="button" className="btn btn-primary" onClick={handleExportPNG}>
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          ดาวน์โหลด PNG
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleExportSVG}>
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          ดาวน์โหลด SVG
        </button>
      </div>
    </div>
  );
}
