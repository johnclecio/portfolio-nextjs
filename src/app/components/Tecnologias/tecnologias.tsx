'use client';

import styles from './tecnologias.module.css';
import shared from '@/src/app/styles/shared.module.css';

const Tecnologias = () => {

    return (

        <section className={shared.section} id="tecnologias">
            {/* 03 · TECNOLOGIAS */}
          <div className={shared['sectionIndex']}>
                <span>03</span>
                <i className={shared.tick}></i>
              </div>

              <div className={shared['sectionBody']}>
                <h2 className={shared.subTitulo}>
                  Tecnologias <span className={shared['dotAccent']}></span>
                </h2>

                <div className={styles['techGrid']}>
                  <div className={styles['techCard']}>
                    <span className={styles['techIcon']} style={{ color: '#f89820' }}>☕</span>
                    Java
                  </div>
                  <div className={styles['techCard']}>
                    <span className={styles['techIcon']}>▲</span>
                    Next.js
                  </div>
                  <div className={styles['techCard']}>
                    <span className={styles['techIcon']} style={{ color: '#61dafb' }}>⚛</span>
                    React
                  </div>
                  <div className={styles['techCard']}>
                    <span className={styles['techIcon']} style={{ color: '#3776ab' }}>🐍</span>
                    Python
                  </div>
                  <div className={styles['techCard']}>
                    <span className={styles['techIcon']} style={{ color: '#ff9900' }}>☁</span>
                    AWS
                  </div>
                  <div className={styles['techCard']}>
                    <span className={styles['techIcon']} style={{ color: '#2496ed' }}>🐳</span>
                    Docker
                  </div>
                  <div className={styles['techCard']}>
                    <span className={styles['techIcon']} style={{ color: '#f05032' }}>⑂</span>
                    Git
                  </div>
                  <div className={styles['techCard']}>
                    <span className={styles['techIcon']} style={{ color: '#336791' }}>🐘</span>
                    PostgreSQL
                  </div>
                </div>
          </div>
      </section>
    )
};

export default Tecnologias;