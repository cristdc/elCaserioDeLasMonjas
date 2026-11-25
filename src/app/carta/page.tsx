import type { Metadata } from "next";
import { MenuExplorer } from "../components/MenuExplorer";

export const metadata: Metadata = {
  title: "Carta | El Caserío de las Monjas",
  description: "Consulta la carta de tapas y platos de El Caserío de las Monjas en Vélez-Málaga.",
};

export default function Carta() {
  return (
    <main className="content-page menu-page">
      <section className="page-heading page-heading--menu content-shell">
        <span className="eyebrow">Bar de tapas y restaurante</span>
        <h1>Tapas y platos<br /><em>para disfrutar.</em></h1>
        <p>
          Explora una selección de tapas y platos de El Caserío de las Monjas,
          en Vélez-Málaga.
        </p>
        <span className="menu-page__note">Carta de muestra · platos y precios pendientes de confirmar</span>
      </section>

      <MenuExplorer />

      <section className="menu-note content-shell">
        <span aria-hidden="true">✳</span>
        <p>
          ¿Tienes alguna alergia o intolerancia? Cuéntanoslo antes de pedir y
          estaremos encantados de orientarte.
        </p>
      </section>

    </main>
  );
}
