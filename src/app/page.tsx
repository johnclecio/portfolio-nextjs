import Hero from "@/src/app/components/Hero/hero";
import Sobre from "@/src/app/components/Sobre/sobre";
import Tecnologias from "@/src/app/components/Tecnologias/tecnologias";
import Projetos from "@/src/app/components/Projetos/projetos";
import Contato from "@/src/app/components/Contato/contato";
import styles from './page.module.css';


const Grid = () => {
  return (

    <main className={styles.page}>
      <Hero />
      <Sobre />
      <Tecnologias />
      <Projetos />
      <Contato />
    </main>
  );
};

export default Grid;