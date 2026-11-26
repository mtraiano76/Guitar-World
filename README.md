
# 🎸 Guitar World

## Descripción del proyecto

Guitar World es una tienda online de guitarras desarrollada
como proyecto final del curso de Front End.

El objetivo es implementar un sitio web de comercio electrónico
que permita visualizar productos, agregarlos a un carrito de
compras, modificar cantidades y simular una compra.

El sitio cuenta con un diseño moderno, responsive y adaptable
a diferentes dispositivos.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Flexbox
- CSS Grid
- Google Fonts
- API REST (MockAPI)
- Fetch API
- LocalStorage
- FormSubmit
- GitHub
- Netlify

## Funcionalidades

### Catálogo de productos

- Consumo de una API REST mediante Fetch.
- Generación dinámica de tarjetas de productos.
- Visualización de imágenes, categorías, nombres y precios.
- Formato de precios en pesos argentinos.

### Carrito de compras

- Agregar productos al carrito.
- Aumentar y disminuir cantidades.
- Eliminar productos individuales.
- Vaciar el carrito.
- Contador dinámico de unidades.
- Cálculo automático de subtotales y total.
- Persistencia de datos mediante LocalStorage.
- Simulación de finalización de compra.

### Formulario de contacto

- Validación de campos mediante JavaScript.
- Validación del formato del correo electrónico.
- Mensajes de error personalizados.
- Envío de consultas mediante FormSubmit.

### Diseño responsive

- Adaptación a computadoras, tablets y celulares.
- Menú hamburguesa para dispositivos móviles.
- Flexbox para la distribución de productos.
- CSS Grid para la sección de reseñas.
- Bootstrap para el diseño responsive del footer.
- Media queries para diferentes tamaños de pantalla.

### SEO y accesibilidad

- Etiquetas HTML semánticas.
- Metaetiquetas de descripción y robots.
- Textos alternativos en imágenes.
- Atributos ARIA.
- Navegación mediante teclado.
- Indicadores visuales de foco.
- Compatibilidad con preferencias de movimiento reducido.

## Estructura del proyecto

```text
Guitar-World/
│
├── index.html
├── styles.css
├── script.js
├── README.md
└── images/
```

## API REST

Los productos se obtienen desde una API creada en MockAPI.

Endpoint:

https://6b08100458419b87a4392045.mockapi.io/api/v1/productos

La información recibida se procesa mediante JavaScript
y se incorpora dinámicamente al DOM.

## Ejecución local

1. Descargar o clonar el repositorio.
2. Abrir la carpeta con Visual Studio Code.
3. Ejecutar index.html mediante Live Server.
4. Navegar por el sitio y probar sus funcionalidades.

Se requiere conexión a Internet para acceder a la API
y a los recursos externos.

## Objetivos de aprendizaje

- Aplicar HTML semántico.
- Desarrollar interfaces responsive.
- Manipular el DOM mediante JavaScript.
- Consumir servicios externos mediante API REST.
- Gestionar eventos.
- Almacenar información mediante LocalStorage.
- Implementar buenas prácticas de SEO y accesibilidad.
- Publicar un sitio web en Internet.

## Autor

Miguel Traiano

Proyecto final de desarrollo Front End - 2026.

## Aclaración

Guitar World es un proyecto educativo.

Las compras son simuladas y no se realizan transacciones
comerciales ni pagos reales.
