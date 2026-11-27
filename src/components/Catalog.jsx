import { useEffect, useState } from "react";
import { CATEGORIAS, MARCAS, TALLAS, cop } from "../data.js";

export function Filters({ f, setF, maxP, onClear }) {
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  return (
    <div className="filters">
      <input placeholder="Buscar zapato o marca..." value={f.q} onChange={set("q")} />
      <select value={f.categoria} onChange={set("categoria")}>
        <option value="">Todas las categorías</option>
        {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select value={f.genero} onChange={set("genero")}>
        <option value="">Hombre / Mujer</option>
        <option>Hombre</option><option>Mujer</option><option>Unisex</option>
      </select>
      <select value={f.marca} onChange={set("marca")}>
        <option value="">Todas las marcas</option>
        {MARCAS.map((m) => <option key={m}>{m}</option>)}
      </select>
      <select value={f.talla} onChange={set("talla")}>
        <option value="">Cualquier talla</option>
        {TALLAS.map((t) => <option key={t} value={t}>Talla {t}</option>)}
      </select>
      <select value={f.orden} onChange={set("orden")}>
        <option value="">Ordenar por...</option>
        <option value="menor">Precio: menor a mayor</option>
        <option value="mayor">Precio: mayor a menor</option>
        <option value="nombre">Nombre A-Z</option>
      </select>
      <label className="range">Precio máximo: <b>{cop(f.precio)}</b>
        <input type="range" min="0" max={maxP} step="5000" value={f.precio} onChange={set("precio")} />
      </label>
      <label className="check"><input type="checkbox" checked={f.oferta} onChange={set("oferta")} /> Solo ofertas 🔥</label>
      <button className="btn ghost" onClick={onClear}>Limpiar filtros</button>
    </div>
  );
}

export function ProductCard({ p, esFav, onFav, onOpen }) {
  const desc = p.antes ? Math.round((1 - p.precio / p.antes) * 100) : 0;
  return (
    <article className="card" onClick={() => onOpen(p)}>
      <div className="card-img" style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}99)` }}>
        <span>{p.icono}</span>
        {desc > 0 && <em className="badge">-{desc}%</em>}
        <button className="fav" onClick={(e) => { e.stopPropagation(); onFav(p.id); }} aria-label="Favorito">{esFav ? "❤️" : "🤍"}</button>
      </div>
      <div className="card-body">
        <small>{p.marca} · {p.genero}</small>
        <h3>{p.nombre}</h3>
        <div className="prices">
          <b>{cop(p.precio)}</b>
          {p.antes && <s>{cop(p.antes)}</s>}
        </div>
      </div>
    </article>
  );
}

export function ProductModal({ p, onClose, onAdd }) {
  const [talla, setTalla] = useState(null);
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);
  if (!p) return null;
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Cerrar">✕</button>
        <div className="modal-img" style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}99)` }}>{p.icono}</div>
        <div className="modal-info">
          <small>{p.marca} · {p.categoria} · {p.genero}</small>
          <h2>{p.nombre}</h2>
          <div className="prices big"><b>{cop(p.precio)}</b>{p.antes && <s>{cop(p.antes)}</s>}</div>
          <p>{p.desc}</p>
          <h4>Elige tu talla</h4>
          <div className="tallas">
            {p.tallas.map((t) => (
              <button key={t} className={talla === t ? "sel" : ""} onClick={() => setTalla(t)}>{t}</button>
            ))}
          </div>
          <button className="btn" disabled={!talla} onClick={() => { onAdd(p.id, talla); onClose(); }}>
            {talla ? "Agregar al carrito 🛒" : "Selecciona una talla"}
          </button>
        </div>
      </div>
    </div>
  );
}
