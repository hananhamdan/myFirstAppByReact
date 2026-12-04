import Divliner from "../hero/Divliner";
import styles from "./Protofolio.module.css";
import { FaPlus } from "react-icons/fa";


import img1 from "./img1.png";
import img2 from "./img2.png";
import img3 from "./img3.png";
import img4 from "./img4.png";
import img5 from "./img5.png";
import img6 from "./img6.png";

const images = [img1, img2, img3, img4, img5, img6];

function Protofolio() {
  return (
    <section className={styles.portfolio}>
      <h2 className={styles.title}>Portfolio</h2>
      <Divliner />
      <div className={styles.grid}>
  {images.map((src, index) => (
    <div key={src} className={styles.card}>
      <img src={src} alt={`Project ${index + 1}`} />
      <div className={styles.overlay}>
        <FaPlus />
      </div>
    </div>
  ))}
</div>
    </section>
  );
}

export default Protofolio;