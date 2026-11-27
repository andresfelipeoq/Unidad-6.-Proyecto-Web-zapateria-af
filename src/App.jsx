import { useEffect, useMemo, useState } from "react";
import { MAX_PRECIO, PRODUCTOS } from "./data.js";
import useLocalStorage from "./useLocalStorage.js";
import Header from "./components/Header.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import { Filters, ProductCard, ProductModal } from "./components/Catalog.jsx";
import { Beneficios, Contacto, Footer, Hero } from "./components/Sections.jsx";

const FILTROS_INICIALES = { q: "", categoria: "", genero: "", marca: "", talla: "", orden: "", precio: MAX_PRECIO, oferta: false };

export default function App() {
  const [f, setF] = useState(FILTROS_INICIALES);
  const [favs, setFavs] = useLocalStorage("zaf_favs", []);
  const [cart, setCart] = useLocalStorage("zaf_cart", []);
  const [tema, setTema] = useLocalStorage("zaf_tema", "light");
  const [soloFavs, setSoloFavs] = useState(false);
  const [sel, setSel] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => { document.documentElement.setAttribute("data-theme", tema); }, [tema]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const lista = useMemo(() => {
    const q = f.q.toLowerCase().trim();
    const r = PRODUCTOS.filter((p) =>
      `${p.nombre} ${p.marca}`.toLowerCase().includes(q) &&
      (!f.categoria || p.categoria === f.categoria) &&
      (!f.genero || p.genero === f.genero) &&
      (!f.marca || p.marca === f.marca) &&
      (!f.talla || p.tallas.includes(+f.talla)) &&
      p.precio <= +f.precio &&
      (!f.oferta || p.antes) &&
      (!soloFavs || favs.includes(p.id)));
    const orden = {
      menor: (a, b) => a.precio - b.precio,
      mayor: (a, b) => b.precio - a.precio,
      nombre: (a, b) => a.nombre.localeCompare(b.nombre),
    }[f.orden];
    return orden ? r.sort(orden) : r;
  }, [f, favs, soloFavs]);

  const toggleFav = (id) => setFavs(favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id]);

  const agregar = (id, talla) => {
    const existe = cart.find((i) => i.id === id && i.talla === talla);
    setCart(existe
      ? cart.map((i) => (i === existe ? { ...i, cant: i.cant + 1 } : i))
      : [...cart, { id, talla, cant: 1 }]);
    setToast("Agregado al carrito ✅");
  };
  const cambiarCant = (id, talla, d) =>
    setCart(cart.map((i) => (i.id === id && i.talla === talla ? { ...i, cant: Math.max(1, i.cant + d) } : i)));
  const quitar = (id, talla) => setCart(cart.filter((i) => !(i.id === id && i.talla === talla)));

  return (
    <>
      <Header
        cartCount={cart.reduce((s, i) => s + i.cant, 0)}
        favCount={favs.length}
        soloFavs={soloFavs}
        onFavs={() => { setSoloFavs(!soloFavs); location.hash = "#catalogo"; }}
        onCart={() => setCartOpen(true)}
        tema={tema}
        onTema={() => setTema(tema === "dark" ? "light" : "dark")}
      />
      <Hero total={PRODUCTOS.length} />
      <section id="catalogo" className="container catalogo">
        <h2>Catálogo</h2>
        <Filters f={f} setF={setF} maxP={MAX_PRECIO} onClear={() => { setF(FILTROS_INICIALES); setSoloFavs(false); }} />
        <p className="count">{lista.length} producto(s){soloFavs && " · solo favoritos"}</p>
        <div className="grid">
          {lista.map((p) => (
            <ProductCard key={p.id} p={p} esFav={favs.includes(p.id)} onFav={toggleFav} onOpen={setSel} />
          ))}
        </div>
        {lista.length === 0 && <p className="empty">😕 No encontramos zapatos con esos filtros.</p>}
      </section>
      <Beneficios />
      <Contacto />
      <Footer />
      <ProductModal key={sel?.id} p={sel} onClose={() => setSel(null)} onAdd={agregar} />
      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)}
        onQty={cambiarCant} onRemove={quitar} onClear={() => setCart([])} />
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
