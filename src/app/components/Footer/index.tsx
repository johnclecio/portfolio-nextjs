'use client';

import styles from './footer.module.css';

const Footer = () => {
  const voltarAoTopo = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className="logo">
        <span>&lt;/&gt;</span> John Lima
      </div>
      <p className={styles['text-footer']}>© 2026 Todos os direitos reservados.</p>
      <button
        className={styles['to-top']}
        aria-label="voltar ao topo"
        onClick={voltarAoTopo}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;