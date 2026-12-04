
import avatar from "../../Avatar.svg";
import styles from "./Hero.module.css";
import Divliner from "./Divliner";

function Hero() {
  return (
    <section className={styles.hero}>
      <img className={styles.avatar} src={avatar} alt="Avatar" />
      <h1 className={styles.title}>Start Bootstrap</h1>
      <Divliner />
      <p className={styles.subtitle}>Graphic Artist - Web Designer - Illustrator</p>
    </section>
  );
}

export default Hero;