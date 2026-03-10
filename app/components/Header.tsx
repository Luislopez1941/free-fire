'use client';

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-content">
        <Image src="/full_logo.969f536.png" alt="Free Fire Logo" className="logo-header" width={120} height={35} />
        
        <button className="hamburger" onClick={toggleMenu}>
          <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
        </button>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <div className="nav-header">
            <h4>Menú</h4>
          </div>
          <div className="nav-content">
            <Link href="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link href="/planes" className="nav-link" onClick={() => setIsMenuOpen(false)}>Ver Nuestros Planes</Link>
            <Link href="/quienes-somos" className="nav-link" onClick={() => setIsMenuOpen(false)}>Quiénes Somos</Link>
            <Link href="/contacto" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contacto</Link>
          </div>
          <div className="nav-footer">
            <p>© 2026 Free Fire</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
