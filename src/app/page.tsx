import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <Image
          alt="Salón de restaurante preparado para recibir a sus comensales"
          className="home-hero__image"
          fill
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/patio.png`}
        />
        <div aria-hidden="true" className="home-hero__shade" />
        <div className="home-hero__copy content-shell">
          <span className="eyebrow eyebrow--light">Bar de tapas · restaurante</span>
          <h1>Tapas, platos<br />y buenos momentos.</h1>
          <p>
            El Caserío de las Monjas te espera en Vélez-Málaga para disfrutar
            de una comida en buena compañía.
          </p>
          <div className="home-hero__actions">
            <Link className="button button--outline-light" href="/carta">
              Descubrir nuestra carta <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button--outline-light" href="/contacto">
              Contacto <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-story content-shell">
        <div className="home-story__photo">
          <Image
            alt="Ingredientes frescos y coloridos preparados en cocina"
            fill
            sizes="(max-width: 760px) 100vw, 52vw"
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/producto.png`}
          />
        </div>
        <div className="home-story__copy">
          <span className="eyebrow">El Caserío de las Monjas</span>
          <h2>Un lugar para<br />disfrutar de<br />los mejores platos.</h2>
          <span aria-hidden="true" className="short-rule" />
          <p>
            Descubre una exquisita variedad de platos elaborados con ingredientes de calidad, sabores únicos y mucho mimo en cada detalle. Una experiencia gastronómica para disfrutar y deleitar todos los sentidos.
          </p>
          <Link className="text-link" href="/sobre-nosotros">
            Conócenos <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section aria-label="Descubre El Caserío" className="home-highlights content-shell">
        <Link className="highlight-card" href="/carta">
          <span className="highlight-card__photo">
            <Image alt="Platos servidos en una mesa" fill sizes="(max-width: 760px) 100vw, 33vw" src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/plato-nueva.png`} />
          </span>
          <span className="highlight-card__body">
            <span className="highlight-card__title">Tapas y platos</span>
            <span>Consulta la carta de El Caserío de las Monjas.</span>
            <span className="highlight-card__action">Ver carta <span aria-hidden="true">→</span></span>
          </span>
        </Link>
        <Link className="highlight-card" href="/contacto">
          <span className="highlight-card__photo">
            <Image alt="Terraza de restaurante abierta al paisaje" fill sizes="(max-width: 760px) 100vw, 33vw" src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/salon.png`} />
          </span>
          <span className="highlight-card__body">
            <span className="highlight-card__title">¿Tienes alguna duda?</span>
            <span>Encuentra nuestros datos de contacto y prepara tu visita.</span>
            <span className="highlight-card__action">Contactar <span aria-hidden="true">→</span></span>
          </span>
        </Link>
        <Link className="highlight-card" href="/sobre-nosotros">
          <span className="highlight-card__photo">
            <Image alt="Mesa servida con platos para compartir" fill sizes="(max-width: 760px) 100vw, 33vw" src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/conocenos-nuevo.png`} />
          </span>
          <span className="highlight-card__body">
            <span className="highlight-card__title">Conócenos</span>
            <span>Un bar de tapas y restaurante en Vélez-Málaga.</span>
            <span className="highlight-card__action">Sobre nosotros <span aria-hidden="true">→</span></span>
          </span>
        </Link>
      </section>

    </main>
  );
}
