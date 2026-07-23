'use client';

import styles from './sobre.module.css';
import shared from '@/src/app/styles/shared.module.css';


const Sobre = () => {
  return (
    <section className={shared.section} id="sobre">
              {/* 02  SOBRE */}
                <div className={shared.sectionIndex}>
                  <span>02</span>
                  <i className={shared.tick}></i>
                </div>

                <div className={`${shared.sectionBody} ${styles.aboutGrid}`}>
                    <div className={styles.aboutText}>
                        <h2 className={shared.subTitulo}>Sobre Mim <span className={shared.dotAccent}></span></h2>
                        <p className={shared.pText}>Sou estudante de Engenharia de Software e desenvolvedor apaixonado por criar soluções eficientes, modernas e escaláveis. Tenho experiência com desenvolvimento web, automação e integração de sistemas.</p>
                        <p className={shared.pText}>Atualmente, foco em aprimorar minhas habilidades em tecnologias como Next.js, Python, Java e serviços em nuvem, sempre buscando aprender e compartilhar conhecimento.</p>
                    </div>

                    <div className={styles.aboutCard}>
                        <div className={styles.aboutCardIcon}>&lt;/&gt;</div>
                        <ul className={styles.aboutList}>
                            <li>Foco em desenvolvimento web</li>
                            <li>Boas práticas e código limpo</li>
                            <li>Apaixonado por tecnologia</li>
                            <li>Sempre aprendendo</li>
                        </ul>
                        <div className={styles.aboutProgress}><span></span></div>
                    </div>
                </div>
      </section>
  );
};

export default Sobre;