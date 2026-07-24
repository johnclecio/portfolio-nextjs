'use client';

import { useState } from 'react';
import styles from './header.module.css';
import shared from '@/src/app/styles/shared.module.css';

const Header = () => {
  const [menuAberto, setMenuAberto] = useState(false);
  const [tema, setTema] = useState<'dark' | 'light'>('dark');

  const toggleMenu = () => setMenuAberto((prev) => !prev);

  const fecharMenu = () => setMenuAberto(false);

  const toggleTema = () => {
    const novoTema = tema === 'dark' ? 'light' : 'dark';
    setTema(novoTema);
    document.documentElement.setAttribute('data-theme', novoTema);
  };

  return (
    <header className={styles.header}>
      <div className={shared.logo}>
        <span>&lt;/&gt;</span> John Lima
      </div>

      <nav className={`${styles.navbar} ${menuAberto ? styles.open : ''}`} id="navbar">
        <ul>
          <li>
            <a href="#inicio"  onClick={fecharMenu} className={styles.active}>
              Inicio
            </a>
          </li>
          <li>
            <a href="#sobre" className="nav-link" onClick={fecharMenu}>
              Sobre
            </a>
          </li>
          <li>
            <a href="#projetos" className="nav-link" onClick={fecharMenu}>
              Projetos
            </a>
          </li>
          <li>
            <a href="#contato" className="nav-link" onClick={fecharMenu}>
              Contato
            </a>
          </li>
        </ul>
      </nav>

      <div className={styles.headerActions}>
        <button
          className={styles.themeToggle}
          aria-label="alternar tema"
          onClick={toggleTema}
        >
          {tema === 'dark' ? (
            <svg
              className={styles.iconMoon}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg
              className={styles.iconSun}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          )}
        </button>

        <button
          className={`${styles.menuToggle} ${menuAberto ? styles.active : ''}`}
          aria-label="menu"
          aria-expanded={menuAberto}
          aria-controls="navbar"
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Header;