import Container from "../container/Container.jsx";
import styles from "./Header.module.css";

function Header() {
    
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.row}>
          <h2 className={styles.logo}>Start Bootstrap</h2>
         
          <ul className={styles.links}>
            <li>Portfolio</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
      </Container>
    </header>
  );
}

export default Header;