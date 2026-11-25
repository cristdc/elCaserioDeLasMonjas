
import Link from "next/link";
import styles from "./style.module.css";

export default function Header() {
  console.log("CSS MODULE:", styles);
  console.log("HEADER CLASS:", styles.header);

  return (
    <header className={styles.header}>
      <div className={styles.container}>

        <Link href="/" className={styles.logo}>
          <span className={styles.logoTitle}>
            El Caserío
          </span>
          <span className={styles.logoSubtitle}>
            De las Monjas
          </span>
        </Link>

        <nav className={styles.nav}>
          <Link href="/">Inicio</Link>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/espacio">El espacio</Link>
          <Link href="/galeria">Galería</Link>
          <Link href="/contacto">Contacto</Link>
        </nav>

        <Link href="/contacto" className={styles.reserve}>
          Reservar
        </Link>

      </div>
    </header>
  );
}
