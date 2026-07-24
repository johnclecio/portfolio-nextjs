
'use client';


import styles from './projetos.module.css';
import shared from '@/src/app/styles/shared.module.css';
const Projetos = () => {



        return(
        <section className={shared.section} id="projetos">
            {/* 04 · PROJETOS */}
            <div className={shared['sectionIndex']}>
            <span>04</span>
            <i className={shared.tick}></i>
            </div>

            <div className={shared['sectionBody']}>
            <div className={styles['sectionHead']}>
                <h2>
                Projetos <span className={shared['dotAccent']}></span>
                </h2>
                
                <a
                href="https://github.com/johnclecio?tab=repositories"
                target="_blank"
                rel="noopener"
                className={styles['linkArrow']}
                
                >
                Ver todos os projetos &rarr;
                </a>
            </div>

            <div className={styles['projectGrid']}>
                <article className={styles['projectCard']}>
                <div className={`${styles['projectThumb']} ${styles['thumb1']}`}></div>
                <h3>TopDestinos</h3>
                <p>Next.js + React + TypeScript + CSS Modules</p>
                <span className={`${styles.tag} ${styles['tagOrange']}`}>
                    Rotas estáticas e dinâmicas
                </span>
                
                <a
                    href="https://github.com/johnclecio/listaDeTarefa/tree/main/TopDestinos"
                    target="_blank"
                    rel="noopener"
                    className={styles['projectLink']}
                
                >
                    Ver Projeto <span>&rarr;</span>
                </a>
                </article>

                <article className={styles['projectCard']}>
                <div className={`${styles['projectThumb']} ${styles['thumb2']}`}></div>
                <h3>Blog Esportivo</h3>
                <p>Next.js + SEO + JSON</p>
                <span className={`${styles.tag} ${styles['tagGreen']}`}>Web</span>
                
                <a
                    href="https://github.com/johnclecio/Next-Blog"
                    target="_blank"
                    rel="noopener"
                    className={styles['projectLink']}
                
                >
                    Ver Projeto <span>&rarr;</span>
                </a>
                </article>

                <article className={styles['projectCard']}>
                <div className={`${styles['projectThumb']} ${styles['thumb3']}`}></div>
                <h3>CineLista</h3>
                <p>Catálogo de filmes</p>
                <span className={`${styles.tag} ${styles['tagPurple']}`}>Web</span>
                
                <a
                    href="https://github.com/johnclecio/Next-cinelista"
                    target="_blank"
                    rel="noopener"
                    className={styles['projectLink']}
                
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
