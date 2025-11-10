import React from 'react';

export default function Home(){
  return (
    <div className="container">
      <h1 className="page-title">Mobile Legends — Home</h1>
      <p className="lead">Selamat datang! Pilih menu untuk melihat informasi hero, event, dan kontak.</p>

      <section>
        <h3 className="section-title">Hero pilihan</h3>
        <ul className="hero-list">
          <li>Fighter: Chou</li>
          <li>Marksman: Granger</li>
          <li>Assassin: Lancelot</li>
        </ul>
      </section>
    </div>
  );
}
