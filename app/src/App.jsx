import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [masuk, setMasuk] = useState(false);

  return (
    <main className={masuk ? "dashboard" : "splash"}>
      {!masuk ? (
        <>
          <div className="orb">AR</div>
          <h1>PROJECT <span>AR</span></h1>
          <p>LABEL MANAGEMENT SYSTEM</p>
          <div className="loading"></div>
          <button onClick={() => setMasuk(true)}>
            MASUK KE SISTEM
          </button>
        </>
      ) : (
        <>
          <h1>PROJECT <span>AR</span></h1>
          <p>Selamat Datang</p>
          <h2>Dashboard</h2>
          <section className="menus">
            {[
              'Input PO',
              'Scan Foto',
              'Input SN',
              'Data PO',
              'Cari Data',
              'Laporan'
            ].map(item => (
              <button className="menu" key={item}>
                ✦ {item}
              </button>
            ))}
          </section>
        </>
      )}
      <p className="footer">POWERED BY PROJECT AR</p>
    </main>
  );
}
