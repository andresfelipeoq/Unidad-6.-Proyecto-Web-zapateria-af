import { COSTO_ENVIO, ENVIO_GRATIS_DESDE, PRODUCTOS, WHATSAPP, cop } from "../data.js";

export default function CartDrawer({ open, items, onClose, onQty, onRemove, onClear }) {
  const lineas = items
    .map((i) => ({ ...i, p: PRODUCTOS.find((x) => x.id === i.id) }))
    .filter((l) => l.p);
  const subtotal = lineas.reduce((s, l) => s + l.p.precio * l.cant, 0);
  const envio = subtotal === 0 || subtotal >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO;
  const total = subtotal + envio;

  const pedir = () => {
    const detalle = lineas
      .map((l) => `• ${l.cant} x ${l.p.nombre} (talla ${l.talla}) - ${cop(l.p.precio * l.cant)}`)
      .join("\n");
    const msg = `Hola, quiero hacer este pedido en Zapatería AF:\n${detalle}\nEnvío: ${envio ? cop(envio) : "Gratis"}\nTotal: ${cop(total)}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <>
      <div className={"overlay " + (open ? "show" : "")} onClick={onClose}></div>
      <aside className={"drawer " + (open ? "open" : "")}>
        <div className="drawer-head"><h2>Tu carrito 🛒</h2><button className="close static" onClick={onClose}>✕</button></div>
        <div className="drawer-items">
          {lineas.length === 0 && <p className="empty">Tu carrito está vacío.</p>}
          {lineas.map((l) => (
            <div className="line" key={l.id + "-" + l.talla}>
              <div className="line-img" style={{ background: l.p.color }}>{l.p.icono}</div>
              <div className="line-info">
                <b>{l.p.nombre}</b>
                <small>Talla {l.talla} · {cop(l.p.precio)}</small>
                <div className="qty">
                  <button onClick={() => onQty(l.id, l.talla, -1)}>−</button>
                  <span>{l.cant}</span>
                  <button onClick={() => onQty(l.id, l.talla, 1)}>+</button>
                  <button className="del" onClick={() => onRemove(l.id, l.talla)}>🗑</button>
                </div>
              </div>
              <b>{cop(l.p.precio * l.cant)}</b>
            </div>
          ))}
        </div>
        {lineas.length > 0 && (
          <div className="drawer-foot">
            <div className="row"><span>Subtotal</span><span>{cop(subtotal)}</span></div>
            <div className="row"><span>Envío</span><span>{envio ? cop(envio) : "Gratis"}</span></div>
            {envio > 0 && <small>Envío gratis desde {cop(ENVIO_GRATIS_DESDE)}</small>}
            <div className="row total"><span>Total</span><span>{cop(total)}</span></div>
            <button className="btn wa" onClick={pedir}>Pedir por WhatsApp</button>
            <button className="btn ghost" onClick={onClear}>Vaciar carrito</button>
          </div>
        )}
      </aside>
    </>
  );
}
