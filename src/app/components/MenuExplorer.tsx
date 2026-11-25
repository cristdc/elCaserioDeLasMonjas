"use client";

import { useMemo, useState } from "react";

const sections = [
  {
    name: "Para abrir boca",
    dishes: [
      { name: "Aceitunas aliñadas", description: "Aliño de la casa, cítricos y hierbas", price: "4 €" },
      { name: "Salmorejo cordobés", description: "Tomate, AOVE, huevo y jamón", price: "9 €" },
      { name: "Croquetas caseras", description: "Cremosas por dentro, doradas por fuera", price: "12 €" },
    ],
  },
  {
    name: "De la tierra y el mar",
    dishes: [
      { name: "Ensaladilla de la casa", description: "Patata, ventresca y piparras", price: "11 €" },
      { name: "Carrillada al vino tinto", description: "Cocción lenta y patatas al romero", price: "18 €" },
      { name: "Pescado del día", description: "Según mercado, con guarnición de temporada", price: "s/m" },
    ],
  },
  {
    name: "Algo dulce",
    dishes: [
      { name: "Torrija de brioche", description: "Canela, miel y helado de vainilla", price: "8 €" },
      { name: "Tarta de queso", description: "Cremosa, con mermelada de temporada", price: "8 €" },
    ],
  },
];

const categories = ["Todos", ...sections.map((section) => section.name)];

export function MenuExplorer() {
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");

  const dishes = useMemo(
    () =>
      sections.flatMap((section) =>
        section.dishes
          .filter(() => category === "Todos" || section.name === category)
          .map((dish) => ({ ...dish, category: section.name })),
      ).filter((dish) =>
        `${dish.name} ${dish.description} ${dish.category}`
          .toLocaleLowerCase("es")
          .includes(query.trim().toLocaleLowerCase("es")),
      ),
    [category, query],
  );

  return (
    <section aria-label="Explora la carta" className="menu-content content-shell">
      <div className="menu-controls">
        <label className="menu-search">
          <span>Busca un plato</span>
          <input
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Prueba «croquetas»"
            type="search"
            value={query}
          />
        </label>
        <div aria-label="Filtrar por categoría" className="menu-filters" role="group">
          {categories.map((item) => (
            <button
              aria-pressed={category === item}
              className="menu-filter"
              key={item}
              onClick={() => setCategory(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="menu-results">
        {dishes.length === 1 ? "1 plato" : `${dishes.length} platos`}
      </p>
      {dishes.length > 0 ? (
        <div className="menu-items">
          {dishes.map((dish) => (
            <article className="menu-item" key={dish.name}>
              <div>
                <span className="menu-item__category">{dish.category}</span>
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
              </div>
              <span className="menu-item__price">{dish.price}</span>
            </article>
          ))}
        </div>
      ) : (
        <div className="menu-empty">
          <span aria-hidden="true">✳</span>
          <p>No encontramos platos con esa búsqueda.</p>
          <button
            className="text-link"
            onClick={() => {
              setQuery("");
              setCategory("Todos");
            }}
            type="button"
          >
            Ver toda la carta <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}
    </section>
  );
}
