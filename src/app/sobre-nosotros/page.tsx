import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Sobre nosotros | El Caserío de las Monjas",
  description: "Conoce El Caserío de las Monjas, bar de tapas y restaurante en Vélez-Málaga.",
};

const values = [
  {
    number: "01",
    title: "Tapas",
    description: "El Caserío de las Monjas es un bar de tapas en Vélez-Málaga.",
  },
  {
    number: "02",
    title: "Restaurante",
    description: "Un restaurante en Vélez-Málaga donde disfrutar de una comida.",
  },
  {
    number: "03",
    title: "Dónde estamos",
    description: "Nos encontrarás en Vélez-Málaga. Consulta la dirección en contacto.",
  },
];

export default function SobreNosotros() {
  return (
    <main className="content-page story-page">
      <section className="page-heading content-shell">
        <span className="eyebrow">Sobre El Caserío</span>
        <h1>Tapas y restaurante<br /><em>en Vélez-Málaga.</em></h1>
        <p>
          Una visita a este restaurante es siempre una apuesta segura. Su ambiente, la calidad de sus platos y la atención al detalle hacen que cada experiencia sea especial. ¡Un lugar al que querrás volver y que, sin duda, no te defraudará!
        </p>
      </section>

      <section className="story-section content-shell">
        <div className="story-section__photo">
          <Image
            alt="Terraza preparada para compartir una comida"
            fill
            loading="eager"
            sizes="(max-width: 760px) 100vw, 50vw"
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/salon.png`}
          />
        </div>
        <div className="story-copy">
          <span className="eyebrow">Nuestra propuesta</span>
          <h2>Un lugar para<br /><em>disfrutar a tu ritmo.</em></h2>
          <p>
            Somos un bar de tapas y restaurante para disfrutar de una comida en
            buena compañía, tanto si vienes a picar algo como a sentarte a la
            mesa.
          </p>
          <p>
            Estamos en Vélez-Málaga. En las secciones de carta y contacto
            encontrarás la información práctica para preparar tu visita.
          </p>
          <Link className="text-link" href="/carta">Explorar la carta <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="values-section content-shell">
        
      </section>

    </main>
  );
}
