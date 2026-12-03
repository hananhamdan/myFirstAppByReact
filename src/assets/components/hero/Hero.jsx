import { FaStar } from "react-icons/fa";
import avatar from "../../Avatar.svg";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section className={styles.hero}>
      <img className={styles.avatar} src={avatar} alt="Avatar" />
      <h1 className={styles.title}>Start Bootstrap</h1>
      <div className={styles.divider}>
        <span className={styles.line}></span>
        <FaStar />
        <span className={styles.line}></span>
      </div>
      <p className={styles.subtitle}>Graphic Artist - Web Designer - Illustrator</p>
    </section>
  );
}

export default Hero;