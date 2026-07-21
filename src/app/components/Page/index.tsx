'use client';

import styles from './page.module.css';
import Image from "next/image";
const Page = () => {
  return (
    <main className={styles.page}>
          {/* 01 · HERO */}
          <section className={styles.hero} id="inicio">
              <div className={styles['section-index']}>
                  <span>01</span>
                  <i className={styles.tick}></i>
              </div>

              <div className={styles['status-badge']}>
                  <span className={styles.dot}></span>
                  <span>Disponível para oportunidades</span>
              </div>

              <div className={styles['main-content']}>
                  <div className={styles['hero-left']}>
                      <h1>John Lima</h1>
                      <span>Software Engineering Student</span>
                      <p className={styles['hero-stack']}>
                          Desenvolvimento Web &nbsp;•&nbsp; Java &nbsp;•&nbsp; Next.js &nbsp;•&nbsp; Python
                      </p>

                      <div className={styles['hero-cta']}>
                          <a href="#projetos" className={`${styles.btn} ${styles['btn-primary']}`}>
                              Ver Projetos <span>&rarr;</span>
                          </a>

                          <a
                          href="https://github.com/johnclecio"
                          target="_blank"
                          rel="noopener"
                          className={`${styles.btn} ${styles['btn-ghost']}`}
                          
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
                      className={`${styles.btn} ${styles['btn-ghost']}`}
                      
                      >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.11 20.45H3.56V9h3.55v11.45Z" />
                      </svg>
                      LinkedIn
                  </a>
              </div>
            </div>

          <div className={styles['hero-center']}>
              <div className={`${styles.orbit} ${styles['orbit-1']}`}></div>
              <div className={`${styles.orbit} ${styles['orbit-2']}`}></div>

              <div className={styles.earth}>
               <Image
                src="/images/earth.png"
                alt="Terra"
                width={600}
                height={600}
                priority
                />
                 {/* <img src="../../../../public/images/earth.png" alt="Terra" />*/}
              </div>
          </div>

          <div className={styles['hero-right']}>
              <span>Construindo</span>
              <span>soluções digitais</span>
              <span>com código</span>
              <span>e criatividade</span>
          </div>
      </div><a href="#sobre" className={styles['scroll-cue']} aria-label="rolar para baixo">
              <span className={styles['scroll-dot']}></span>
          </a>
      </section>

      {/* 02 · SOBRE */}
      <section className={styles.section} id="sobre">
        <div className={styles['section-index']}>
          <span>02</span>
          <i className={styles.tick}></i>
        </div>

        <div className={`${styles['section-body']} ${styles['about-grid']}`}>
          <div className={styles['about-text']}>
            <h2>
              Sobre Mim <span className={styles['dot-accent']}></span>
            </h2>
            <p>
              Sou estudante de Engenharia de Software e desenvolvedor apaixonado por criar
              soluções eficientes, modernas e escaláveis. Tenho experiência com desenvolvimento
              web, automação e integração de sistemas.
            </p>
            <p>
              Atualmente, foco em aprimorar minhas habilidades em tecnologias como Next.js,
              Python, Java e serviços em nuvem, sempre buscando aprender e compartilhar
              conhecimento.
            </p>
          </div>

          <div className={styles['about-card']}>
            <div className={styles['about-card-icon']}>&lt;/&gt;</div>
            <ul className={styles['about-list']}>
              <li>Foco em desenvolvimento web</li>
              <li>Boas práticas e código limpo</li>
              <li>Apaixonado por tecnologia</li>
              <li>Sempre aprendendo</li>
            </ul>
            <div className={styles['about-progress']}>
              <span></span>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · TECNOLOGIAS */}
      <section className={styles.section} id="tecnologias">
        <div className={styles['section-index']}>
          <span>03</span>
          <i className={styles.tick}></i>
        </div>

        <div className={styles['section-body']}>
          <h2>
            Tecnologias <span className={styles['dot-accent']}></span>
          </h2>

          <div className={styles['tech-grid']}>
            <div className={styles['tech-card']}>
              <span className={styles['tech-icon']} style={{ color: '#f89820' }}>☕</span>
              Java
            </div>
            <div className={styles['tech-card']}>
              <span className={styles['tech-icon']}>▲</span>
              Next.js
            </div>
            <div className={styles['tech-card']}>
              <span className={styles['tech-icon']} style={{ color: '#61dafb' }}>⚛</span>
              React
            </div>
            <div className={styles['tech-card']}>
              <span className={styles['tech-icon']} style={{ color: '#3776ab' }}>🐍</span>
              Python
            </div>
            <div className={styles['tech-card']}>
              <span className={styles['tech-icon']} style={{ color: '#ff9900' }}>☁</span>
              AWS
            </div>
            <div className={styles['tech-card']}>
              <span className={styles['tech-icon']} style={{ color: '#2496ed' }}>🐳</span>
              Docker
            </div>
            <div className={styles['tech-card']}>
              <span className={styles['tech-icon']} style={{ color: '#f05032' }}>⑂</span>
              Git
            </div>
            <div className={styles['tech-card']}>
              <span className={styles['tech-icon']} style={{ color: '#336791' }}>🐘</span>
              PostgreSQL
            </div>
          </div>
        </div>
      </section>

      {/* 04 · PROJETOS */}
      <section className={styles.section} id="projetos">
        <div className={styles['section-index']}>
          <span>04</span>
          <i className={styles.tick}></i>
        </div>

        <div className={styles['section-body']}>
          <div className={styles['section-head']}>
            <h2>
              Projetos <span className={styles['dot-accent']}></span>
            </h2>
            
            <a
              href="https://github.com/johnclecio?tab=repositories"
              target="_blank"
              rel="noopener"
              className={styles['link-arrow']}
            
            >
              Ver todos os projetos &rarr;
            </a>
          </div>

          <div className={styles['project-grid']}>
            <article className={styles['project-card']}>
              <div className={`${styles['project-thumb']} ${styles['thumb-1']}`}></div>
              <h3>TopDestinos</h3>
              <p>Next.js + React + TypeScript + CSS Modules</p>
              <span className={`${styles.tag} ${styles['tag-orange']}`}>
                Rotas estáticas e dinâmicas
              </span>
              
              <a
                href="https://github.com/johnclecio/listaDeTarefa/tree/main/TopDestinos"
                target="_blank"
                rel="noopener"
                className={styles['project-link']}
              
              >
                Ver Projeto <span>&rarr;</span>
              </a>
            </article>

            <article className={styles['project-card']}>
              <div className={`${styles['project-thumb']} ${styles['thumb-2']}`}></div>
              <h3>Blog Esportivo</h3>
              <p>Next.js + SEO + JSON</p>
              <span className={`${styles.tag} ${styles['tag-green']}`}>Web</span>
              
              <a
                href="https://github.com/johnclecio/Next-Blog"
                target="_blank"
                rel="noopener"
                className={styles['project-link']}
              
              >
                Ver Projeto <span>&rarr;</span>
              </a>
            </article>

            <article className={styles['project-card']}>
              <div className={`${styles['project-thumb']} ${styles['thumb-3']}`}></div>
              <h3>CineLista</h3>
              <p>Catálogo de filmes</p>
              <span className={`${styles.tag} ${styles['tag-purple']}`}>Web</span>
              
              <a
                href="https://github.com/johnclecio/Next-cinelista"
                target="_blank"
                rel="noopener"
                className={styles['project-link']}
              
              >
                Ver Projeto <span>&rarr;</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* 05 · CONTATO */}
      <section className={styles.section} id="contato">
        <div className={styles['section-index']}>
          <span>05</span>
          <i className={styles.tick}></i>
        </div>

        <div className={styles['section-body']}>
          <h2>
            Contato <span className={styles['dot-accent']}></span>
          </h2>
          <p className={styles['contact-intro']}>
            Vamos conversar sobre projetos e oportunidades!
          </p>

          <div className={styles['contact-grid']}>
            <a
              href="https://github.com/johnclecio"
              target="_blank"
              rel="noopener"
              className={styles['contact-card']}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 4.84 3.14 8.95 7.5 10.4.55.1.75-.24.75-.53 0-.26-.01-1.13-.02-2.05-3.05.66-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.9.1-.71.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.42 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.1-2.9 0 0 .93-.3 3.04 1.13a10.6 10.6 0 0 1 5.54 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.5.22 2.62.11 2.9.7.77 1.13 1.75 1.13 2.95 0 4.21-2.57 5.14-5.02 5.41.4.34.75 1 .75 2.03 0 1.47-.01 2.65-.01 3.01 0 .29.2.63.76.52 4.35-1.46 7.49-5.56 7.49-10.4C23.02 5.24 18.27.5 12 .5Z" />
              </svg>
              <div>
                <strong>GitHub</strong>
                <span>/johnclecio</span>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/john-fideles/"
              target="_blank"
              rel="noopener"
              className={styles['contact-card']}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.11 20.45H3.56V9h3.55v11.45Z" />
              </svg>
              <div>
                <strong>LinkedIn</strong>
                <span>/in/john-fideles</span>
              </div>
            </a>

            <a href="mailto:johncleciofl@gmail.com" className={styles['contact-card']}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m2 6 10 7 10-7" />
              </svg>
              <div>
                <strong>Email</strong>
                <span>johncleciofl@gmail.com</span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </main>
  )
  };

  export default Page;
