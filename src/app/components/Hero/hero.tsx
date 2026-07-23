'use client';

import styles from './hero.module.css';
import Image from 'next/image';
import shared from '@/src/app/styles/shared.module.css';


const Hero = () => {
  return (
    

    <section  className={styles.hero} id="inicio">
      {/* 01 · HERO */}
      
      <div className={shared.sectionIndex}>
        <span>01</span>
        <i className={shared.tick}></i></div>
      <div className={styles.statusBadge}>
        <span className={styles.dot}></span>
        <span>Disponível para oportunidades</span>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.heroLeft}>
          <h1>John Lima</h1>
          <span>Software Engineering Student</span>
          <p className={styles.heroStack}>
            Desenvolvimento Web &nbsp;•&nbsp; Java &nbsp;•&nbsp; Next.js &nbsp;•&nbsp; Python
          </p>

          <div className={styles.heroCta}>
            <a href="#projetos" className={`${styles.btn} ${styles.btnPrimary}`}
            >
              Ver Projetos <span>&rarr;</span>
            </a>

            <a
              href="https://github.com/johnclecio"
              target="_blank"
              rel="noopener"
              className={`${styles.btn} ${styles.btnGhost}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 4.84 3.14 8.95 7.5 10.4.55.1.75-.24.75-.53 0-.26-.01-1.13-.02-2.05-3.05.66-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.9.1-.71.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.42 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.1-2.9 0 0 .93-.3 3.04 1.13a10.6 10.6 0 0 1 5.54 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.5.22 2.62.11 2.9.7.77 1.13 1.75 1.13 2.95 0 4.21-2.57 5.14-5.02 5.41.4.34.75 1 .75 2.03 0 1.47-.01 2.65-.01 3.01 0 .29.2.63.76.52 4.35-1.46 7.49-5.56 7.49-10.4C23.02 5.24 18.27.5 12 .5Z" />
              </svg>
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/john-fideles/"
              target="_blank"
              rel="noopener"
              className={`${styles.btn} ${styles.btnGhost}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.11 20.45H3.56V9h3.55v11.45Z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>

        <div className={styles.heroCenter}>
          <div className={`${styles.orbit} ${styles.orbit1}`}></div>
          <div className={`${styles.orbit} ${styles.orbit2}`}></div>

          <div className={styles.earth}>
            <Image src="/images/earth.png" alt="Terra" width={600} height={600} priority />
          </div>
        </div>

        <div className={styles.heroRight}>
          <span>Construindo</span>
          <span>soluções digitais</span>
          <span>com código</span>
          <span>e criatividade</span>
        </div>
      </div>

      <a href="#sobre" className={styles.scrollCue} aria-label="rolar para baixo">
        <span className={styles.scrollDot}></span>
      </a>
    </section>
    
  );
};

export default Hero;