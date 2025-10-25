import styles from "../../styles/Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        © {new Date().getFullYear()} Universidad Autónoma Gabriel René Moreno - Planificacion
      </p>
      <p className={styles.version}>Versión 1.0.0</p>
    </footer>
  );
}

export default Footer;
