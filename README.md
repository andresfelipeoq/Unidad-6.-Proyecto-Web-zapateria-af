# Zapatería AF

 https://andresfelipeoq.github.io/andresfelipeoq-Unidad-6.-Proyecto-Web-zapateria-af/

Tienda de zapatos online hecha con **React 18 + JavaScript (JSX) + HTML + CSS**, construida con **Vite**.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)

## ✨ Funciones
- Catálogo con 12 productos (editable en `src/data.js`)
- Filtros por categoría, género, marca, talla, precio y ofertas; búsqueda y ordenamiento
- Detalle del producto con selección de talla
- Carrito con cantidades, envío y total (se guarda en el navegador)
- Pedido por WhatsApp con el resumen del carrito
- Favoritos, modo claro/oscuro y diseño responsive

## 📁 Estructura
```
├── index.html      Página publicada (versión compilada, todo en un solo archivo)
├── app.html        Entrada de desarrollo de React
├── package.json    Dependencias (React, Vite)
├── vite.config.js
└── src/            Código fuente en React (JSX)
    ├── main.jsx · App.jsx · data.js · styles.css · useLocalStorage.js
    └── components/ Header · Catalog · CartDrawer · Sections
```

## 🌐 Publicación
GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

## 💻 Desarrollo local (opcional)
```bash
npm install
npm run dev
```

## 🔧 Personalizar
- WhatsApp y productos: `src/data.js`
- Datos de contacto: `src/components/Sections.jsx`

## 📄 Licencia
MIT
