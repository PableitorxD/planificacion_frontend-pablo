import styles from "../../styles/Header.module.css";
import logo from "../../assets/imagenes/logo.png";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <img src={logo} alt="Logo UAGRM" className={styles.logo} />
        <h1 className={styles.title}>Planificación</h1>
      </div>
    </header>
  );
}
