import React, { useState } from 'react';
import Sidebar from '../ui/Sidebar';

export default function Dashboard() {
  const [active, setActive] = useState('dashboard');

  const h = new Date().getHours();
  const greet = h < 12 ? 'Selamat pagi' : h < 17 ? 'Selamat siang' : 'Selamat sore';

  function handleNavigate(id) {
    setActive(id);
  }

  return (
    <div className='dashboard'>
      <Sidebar onNavigate={handleNavigate} activePage={active} />

      <div className='dashboard-main'>
        <div className='kpdb01'>
          <div className='dashboard-hero'>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{greet}, Budi! 👋</div>
            <div style={{ fontSize: 13, opacity: 0.95, marginTop: 6 }}>
              Tim RedSeller · {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 22 }}>
            {[
              ['Weekly Plans', '0', 'minggu disubmit'],
              ['Total Tasks', '0', 'semua minggu'],
              ['Daily Reports', '0', 'hari di-log'],
              ['Aktivitas Hari Ini', '0', 'logged today']
            ].map((c, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #eee', borderRadius: 12, padding: 18, boxShadow: '0 4px 16px rgba(2,6,23,0.04)' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase' }}>{c[0]}</div>
                <div style={{ fontSize: 28, fontWeight: 700, margin: '8px 0' }}>{c[1]}</div>
                <div style={{ fontSize: 12, color: '#6b7280' }}>{c[2]}</div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, color: '#111827' }}>Quick Actions</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 22 }}>
            {[['📋', 'Isi Weekly Plan', 'Submit rencana mingguan', 'rs-weekly'], ['📓', 'Isi Daily Report', 'Catat aktivitas hari ini', 'rs-daily'], ['⬇', 'Download Laporan', 'Export laporan magang', 'download']].map((b, i) => (
              <div key={i} onClick={() => handleNavigate(b[3])} style={{ background: '#fff', border: '1px solid #eee', borderRadius: 12, padding: 26, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 120 }}>
                <div style={{ fontSize: 30, marginBottom: 10 }}>{b[0]}</div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{b[1]}</div>
                <div style={{ fontSize: 12, color: '#6b7280', marginTop: 6 }}>{b[2]}</div>
              </div>
            ))}
          </div>

          <div id="dash-recent"></div>
        </div>
      </div>
    </div>
  );
}
