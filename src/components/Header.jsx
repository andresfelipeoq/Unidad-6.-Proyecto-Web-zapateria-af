import { useState } from "react";

export default function Header({ cartCount, favCount, soloFavs, onFavs, onCart, tema, onTema }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header-in">
        <a href="#inicio" className="logo">👟 Zapatería <span>AF</span></a>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menú">☰</button>
        <nav className={"nav " + (open ? "open" : "")} onClick={() => setOpen(false)}>
          <a href="#catalogo">Catálogo</a>
          <a href="#beneficios">Beneficios</a>
          <a href="#contacto">Contacto</a>
          <button className={"btn-ico " + (soloFavs ? "on" : "")} onClick={onFavs}>❤ <b>{favCount}</b></button>
          <button className="btn-ico" onClick={onTema} aria-label="Cambiar tema">{tema === "dark" ? "☀️" : "🌙"}</button>
          <button className="btn-ico cart" onClick={onCart}>🛒 <b>{cartCount}</b></button>
        </nav>
      </div>
    </header>
  );
}
