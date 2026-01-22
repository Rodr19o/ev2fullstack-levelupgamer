# Migración de Sitio HTML a React (CRA)

Este proyecto corresponde a la migración de un sitio web desarrollado en HTML, CSS y JavaScript hacia una aplicación React utilizando Create React App (CRA).

El sitio original corresponde a una tienda de venta de componentes y periféricos para computadores, la cual fue adaptada a una arquitectura SPA (Single Page Application).

## Tecnologías utilizadas
- React (Create React App)
- React Router DOM
- Bootstrap
- JavaScript (ES6)
- CSS

## Estructura del proyecto
- `pages/`: componentes de páginas (Home, About, Contact)
- `components/`: componentes reutilizables (Navbar, Footer)
- `styles/`: estilos CSS migrados desde el sitio original
- `assets/`: imágenes utilizadas en el sitio

## Diferencias entre HTML tradicional y React
- En HTML tradicional cada página recarga el navegador, mientras que en React se utiliza navegación SPA con React Router.
- El formulario de contacto fue migrado a React utilizando estado (`useState`) y validaciones sin recargar la página.
- Los assets (imágenes) fueron importados directamente en los componentes React.
- El sitio ahora está basado en componentes reutilizables.

## Decisiones tomadas
- Se mantuvo la temática original de la tienda de componentes de PC.
- Los estilos fueron reutilizados desde el archivo CSS original.
- Se separaron las páginas y componentes para mejorar la organización y mantenibilidad del proyecto.
