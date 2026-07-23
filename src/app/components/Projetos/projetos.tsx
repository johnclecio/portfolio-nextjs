
'use client';


import styles from './projetos.module.css';
import shared from '@/src/app/styles/shared.module.css';
const Projetos = () => {


{/* 04 · PROJETOS */}
        return(
        <section className={shared.section} id="projetos">
            <div className={shared['sectionIndex']}>
            <span>04</span>
            <i className={shared.tick}></i>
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

        )
};

export default Projetos;
