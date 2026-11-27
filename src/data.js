// Edita este archivo para cambiar tu número de WhatsApp y tus productos.
export const WHATSAPP = "573000000000"; // con indicativo, sin el +
export const ENVIO_GRATIS_DESDE = 200000;
export const COSTO_ENVIO = 12000;
export const TALLAS = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44];

export const cop = (n) => "$" + Math.round(n).toLocaleString("es-CO");

export const PRODUCTOS = [
  { id: 1, nombre: "AF Runner Pro", marca: "AF Sport", categoria: "Deportivos", genero: "Hombre", precio: 189000, antes: 239000, tallas: [39, 40, 41, 42, 43, 44], color: "#e63946", icono: "👟", desc: "Amortiguación ligera para correr todos los días. Suela antideslizante y malla transpirable." },
  { id: 2, nombre: "Urban Street", marca: "UrbanStep", categoria: "Casuales", genero: "Unisex", precio: 139000, tallas: [36, 37, 38, 39, 40, 41, 42], color: "#457b9d", icono: "👟", desc: "Estilo urbano y comodidad para el día a día. Combina con todo." },
  { id: 3, nombre: "Oxford Clásico", marca: "Elegance", categoria: "Formales", genero: "Hombre", precio: 259000, tallas: [39, 40, 41, 42, 43, 44], color: "#3d2c1e", icono: "👞", desc: "Cuero genuino con acabado brillante. Ideal para oficina y eventos." },
  { id: 4, nombre: "Tacón Elegante", marca: "Elegance", categoria: "Formales", genero: "Mujer", precio: 215000, antes: 259000, tallas: [35, 36, 37, 38, 39, 40], color: "#9d0208", icono: "👠", desc: "Tacón medio estable y cómodo, perfecto para toda la jornada." },
  { id: 5, nombre: "TrailMax Bota", marca: "TrailMax", categoria: "Botas", genero: "Hombre", precio: 329000, tallas: [40, 41, 42, 43, 44], color: "#6b4f2a", icono: "🥾", desc: "Bota de montaña resistente al agua con suela de alto agarre." },
  { id: 6, nombre: "Sunwalk Verano", marca: "SunWalk", categoria: "Sandalias", genero: "Mujer", precio: 79000, antes: 99000, tallas: [35, 36, 37, 38, 39, 40], color: "#f4a261", icono: "🩴", desc: "Sandalia fresca y liviana con plantilla anatómica." },
  { id: 7, nombre: "AF Cloud Max", marca: "AF Sport", categoria: "Deportivos", genero: "Mujer", precio: 199000, tallas: [35, 36, 37, 38, 39, 40], color: "#8338ec", icono: "👟", desc: "Máxima amortiguación para entrenar con comodidad." },
  { id: 8, nombre: "Mocasín Casual", marca: "UrbanStep", categoria: "Casuales", genero: "Hombre", precio: 169000, tallas: [39, 40, 41, 42, 43], color: "#264653", icono: "👞", desc: "Mocasín versátil, suave por dentro y elegante por fuera." },
  { id: 9, nombre: "Bota Chelsea", marca: "TrailMax", categoria: "Botas", genero: "Mujer", precio: 279000, antes: 319000, tallas: [35, 36, 37, 38, 39], color: "#212529", icono: "🥾", desc: "Bota tipo Chelsea con elástico lateral y plataforma ligera." },
  { id: 10, nombre: "Slide Playa", marca: "SunWalk", categoria: "Sandalias", genero: "Unisex", precio: 59000, tallas: [36, 37, 38, 39, 40, 41, 42, 43, 44], color: "#2a9d8f", icono: "🩴", desc: "Chancla cómoda para piscina, playa y descanso." },
  { id: 11, nombre: "AF Court Classic", marca: "AF Sport", categoria: "Casuales", genero: "Unisex", precio: 149000, tallas: [36, 37, 38, 39, 40, 41, 42, 43], color: "#e9c46a", icono: "👟", desc: "Tenis de cancha de estilo retro con suela vulcanizada." },
  { id: 12, nombre: "Derby Piel", marca: "Elegance", categoria: "Formales", genero: "Hombre", precio: 239000, antes: 289000, tallas: [40, 41, 42, 43, 44], color: "#5c3d2e", icono: "👞", desc: "Zapato derby de piel con cordones, un clásico atemporal." },
];

export const MAX_PRECIO = Math.max(...PRODUCTOS.map((p) => p.precio));
export const MARCAS = [...new Set(PRODUCTOS.map((p) => p.marca))].sort();
export const CATEGORIAS = [...new Set(PRODUCTOS.map((p) => p.categoria))].sort();
