import { FaDownload } from "react-icons/fa";

import Divliner from "../hero/Divliner";
import styles from "./About.module.css";

function About() {
  return (
    <section className={styles.about}>
    <h2 className={styles.title}>About</h2>
      <Divliner />

      <div className={styles.text}>
        <p>
          Freelancer is a free bootstrap theme created by Start Bootstrap. The
          download includes the complete source files including HTML, CSS, and
          JavaScript as well as optional SASS stylesheets for easy
          customization.
        </p>
        <p>
          You can create your own custom avatar for the masthead, change the
          icon in the dividers, and add your email address to the contact form
          to make it fully functional!
        </p>
      </div>

      <a
        className={styles.button}
        href="https://github.com/StartBootstrap/startbootstrap-freelancer"
        target="_blank"
        rel="noreferrer"
      >
        <FaDownload />
        Free Download!
      </a>
    </section>
  );
}

export default About;