import styles from './Divliner.module.css';
import { FaStar } from "react-icons/fa";
function Divliner(){
    return<div className={styles.divider}>
            <span className={styles.line}></span>
            <FaStar />
            <span className={styles.line}></span>
          </div>
}
export default Divliner;