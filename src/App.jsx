import { useState } from 'react';
import QRCode from 'react-qr-code';
import QRCodeLink from 'qrcode';
import './App.css'

function App() {
  const [link, setLink] = useState('');
  const [qrcodeLink, setQrcodeLink] = useState('');

  function hadleGenerate(link_url) {
    QRCodeLink.toDataURL(link_url, {
      width: 600,
      margin: 3,
      borderRadius: 15,
      color: {
        dark: '#000000ff',
        light: '#ffffffff'
      }
    }, function (err, url) {
      setQrcodeLink(url);
    })
  }

  function handleQrCode(e) {
    setLink(e.target.value);
    hadleGenerate(e.target.value);
  }

  return (

    <section  className="section">
      <div className="container">

        <div className="header">
          <h1>Gerador de QrCode</h1>
        </div>

        <div className="main">


          <div className="qrcode">
            <p>Scan</p>
            <div className="qrcode-container">
              <QRCode
              value={link}
              />
            </div>
          </div>
          

          <div className="input-container">

            <span>Digite o link que deseja converter</span>

            <input
              className="input" 
              placeholder='Digite seu link...'
              value={link}
              onChange={ (e) => handleQrCode(e)}
            />

            <button className='button' disabled={!qrcodeLink} role='button'>
             <a href={qrcodeLink} download={`qrcode-png`}>Baixar</a> 
            </button>

          </div>
          

        </div>

        

      </div>
    </section>
    
  );
}

export default App;
