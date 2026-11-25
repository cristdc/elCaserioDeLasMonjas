"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { href: "/", label: "Inicio", side: "left" },
  { href: "/sobre-nosotros", label: "Sobre nosotros", side: "left" },
  { href: "/carta", label: "Carta", side: "right" },
  { href: "/contacto", label: "Contacto", side: "right" },
];

export function SiteNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación principal"
      className="site-nav"
      data-open={isOpen}
    >
      <button
        aria-controls="primary-navigation"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        className="mobile-nav-toggle"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <span />
        <span />
        <span className="sr-only">{isOpen ? "Cerrar menú" : "Abrir menú"}</span>
      </button>
      <div className="site-nav__items" id="primary-navigation">
        <div className="site-nav__group site-nav__group--left">
          {navigation.filter((item) => item.side === "left").map((item) => (
            <Link
              aria-current={pathname === item.href ? "page" : undefined}
              className="site-nav__link"
              href={item.href}
              key={item.href}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="site-nav__group site-nav__group--right">
          {navigation.filter((item) => item.side === "right").map((item) => (
            <Link
              aria-current={pathname === item.href ? "page" : undefined}
              className="site-nav__link"
              href={item.href}
              key={item.href}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
