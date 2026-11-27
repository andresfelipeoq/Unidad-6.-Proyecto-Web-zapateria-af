import { useState } from "react";
import { WHATSAPP } from "../data.js";

export function Hero({ total }) {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <p className="tag">Colección 2026</p>
        <h1>Da el siguiente paso con <span>estilo</span></h1>
        <p className="lead">Zapatos deportivos, casuales, formales, botas y sandalias. {total} modelos listos para ti.</p>
        <a href="#catalogo" className="btn big">Ver catálogo</a>
      </div>
    </section>
  );
}

export function Beneficios() {
  const items = [
    ["🚚", "Envíos a todo el país", "Gratis en compras desde $200.000"],
    ["🔄", "Cambios fáciles", "30 días para cambiar tu talla"],
    ["🔒", "Compra segura", "Pide por WhatsApp con atención real"],
    ["⭐", "Calidad garantizada", "Materiales resistentes y cómodos"],
  ];
  return (
    <section id="beneficios" className="beneficios">
      <div className="container grid4">
        {items.map(([i, t, d]) => (
          <div className="benef" key={t}><span>{i}</span><h3>{t}</h3><p>{d}</p></div>
        ))}
      </div>
    </section>
  );
}

export function Contacto() {
  const [d, setD] = useState({ nombre: "", tel: "", msg: "" });
  const [error, setError] = useState(false);
  const ok = d.nombre.trim().length >= 3 && /^[0-9+ ]{7,15}$/.test(d.tel) && d.msg.trim().length > 0;
  const set = (k) => (e) => setD({ ...d, [k]: e.target.value });
  const enviar = (e) => {
    e.preventDefault();
    if (!ok) return setError(true);
    const t = `Hola, soy ${d.nombre} (${d.tel}). ${d.msg}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`, "_blank");
  };
  return (
    <section id="contacto" className="container contacto">
      <h2>Contáctanos</h2>
      <div className="two">
        <form onSubmit={enviar}>
          <input placeholder="Tu nombre" value={d.nombre} onChange={set("nombre")} />
          <input placeholder="Teléfono" value={d.tel} onChange={set("tel")} />
          <textarea rows="4" placeholder="¿En qué te ayudamos?" value={d.msg} onChange={set("msg")} />
          {error && !ok && <p className="err">Revisa tu nombre (mínimo 3 letras), teléfono y mensaje.</p>}
          <button className="btn wa">Enviar por WhatsApp</button>
        </form>
        <ul className="info">
          <li>📍 Manizales, Caldas</li>
          <li>📞 +57 300 000 0000</li>
          <li>✉️ contacto@zapateriaaf.com</li>
          <li>🕒 Lun–Sáb 8am–7pm</li>
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Zapatería AF. Hecho con React ⚛️</p>
    </footer>
  );
}
