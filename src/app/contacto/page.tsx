import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contacto | El Caserío de las Monjas",
  description: "Contacta con El Caserío de las Monjas, bar de tapas y restaurante en Vélez-Málaga.",
};

const contactDetails = [
  {
    label: "Dirección",
    detail: "Calle Federico Téllez Macías, 4, 29700 Vélez-Málaga, Málaga",
    href: "https://maps.google.com/?q=Calle+Federico+Téllez+Macías+4+29700+Vélez-Málaga+Málaga",
  },
  { label: "Teléfono", detail: "952557363" },
];

export default function Contacto() {
  return (
    <main className="content-page contact-page">
      <section className="page-heading content-shell">
        <span className="eyebrow">Estamos para ayudarte</span>
        <h1>Hablemos<br /><em>de buenos momentos.</em></h1>
        <p>
          ¿Tienes alguna consulta sobre la carta o el establecimiento?
          Aquí encontrarás los datos de contacto de nuestro bar y restaurante
          en Vélez-Málaga.
        </p>
      </section>

      <section className="contact-content content-shell">
        <div className="contact-card">
          <span className="eyebrow">Encuéntranos</span>
          <h2>La puerta<br />está abierta.</h2>
          <p>
            Consulta la dirección y los datos de contacto antes de tu visita.
          </p>
          <div className="contact-details">
            {contactDetails.map((item) => (
              <div className="contact-detail" key={item.label}>
                <span>{item.label}</span>
                {item.href ? (
                  <p>
                    <a href={item.href} rel="noreferrer" target="_blank">
                      {item.detail} <span aria-hidden="true">↗</span>
                    </a>
                  </p>
                ) : (
                  <p>{item.detail}</p>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="contact-aside">
          <span aria-hidden="true" className="contact-aside__icon">✳</span>
          <span className="eyebrow">Bar de tapas y restaurante</span>
          <h2>Tapas y platos.<br /><em>A tu manera.</em></h2>
          <p>
            Consulta la carta y descubre la propuesta de El Caserío de las
            Monjas.
          </p>
          <Link className="button button--olive" href="/carta">Ver la carta</Link>
        </div>
      </section>
      <section aria-labelledby="contact-faq-title" className="faq-section content-shell">
        <div>
          <span className="eyebrow">Antes de venir</span>
          <h2 id="contact-faq-title">Preguntas<br /><em>frecuentes.</em></h2>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>¿Tenéis opciones para alergias o intolerancias?</summary>
            <p>
              Indícaselo al equipo antes de pedir. Te ayudarán a consultar los
              ingredientes y las opciones disponibles ese día.
            </p>
          </details>
          <details className="faq-item">
            <summary>¿Puedo consultar por grupos o celebraciones?</summary>
            <p>
              Sí. Contacta con nosotros para concretar
              los detalles directamente.
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}
