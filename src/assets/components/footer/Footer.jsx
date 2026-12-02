import { FaFacebookF, FaTwitter, FaLinkedinIn, FaDribbble } from "react-icons/fa";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.row}>
        <div className={styles.col}>
          <h3>Location</h3>
          <p>
            2215 John Daniel Drive
            <br />
            Clark, MO 65243
          </p>
        </div>

        <div className={styles.col}>
          <h3>Around the Web</h3>
          <div className={styles.icons}>
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="#" aria-label="Dribbble"><FaDribbble /></a>
          </div>
        </div>

        <div className={styles.col}>
          <h3>About Freelancer</h3>
          <p>
            Freelance is a free to use, MIT licensed Bootstrap theme created by{" "}
            <a href="https://startbootstrap.com">Start Bootstrap</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;