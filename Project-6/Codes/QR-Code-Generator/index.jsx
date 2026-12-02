import React,{useState} from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './styles.css';

export default function QRCodeGenerator() {
  const [inputText, setInputText] = useState('');
  const [qrValue, setQrValue] = useState('');

  const handleGenerate = () => {
    setQrValue(inputText);
  };

  return (
    <div className="container">
      <h1>QR Code Generator</h1>
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Enter text or link..."
        className="input-box"
      />
      <button onClick={handleGenerate} className="generate-btn">
        Generate
      </button>

      {qrValue && (
        <div className="qr-box">
          <QRCodeSVG value={qrValue} size={200} />
        </div>
      )}
    </div>
  );
}
