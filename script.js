

/* =========================================
   MENÚ HAMBURGUESA ACCESIBLE
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    const abierto = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", abierto);

    menuToggle.setAttribute(
        "aria-label",
        abierto ? "Cerrar menú" : "Abrir menú"
    );

});

// Función para cerrar el menú

function cerrarMenu() {

    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Abrir menú");

}

// Cerrar menú al seleccionar una opción

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", cerrarMenu);

});

// Cerrar menú con la tecla Escape

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape" &&
        navLinks.classList.contains("active")) {

        cerrarMenu();

        menuToggle.focus();

    }

});



/* =========================================
   CONFIGURACIÓN DE LA API REST
========================================= */

const API_URL = "https://6b08100458419b87a4392045.mockapi.io/api/v1/productos";

const productosContainer = document.getElementById("productos-container");

let productos = [];


/* =========================================
   OBTENER PRODUCTOS DE LA API
========================================= */

async function obtenerProductos() {

    try {

        productosContainer.textContent = "Cargando productos...";

        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error("Error al obtener los productos");
        }

        productos = await respuesta.json();

        mostrarProductos(productos);

    } catch (error) {

        console.error("Error:", error);

        productosContainer.textContent =
            "No se pudieron cargar los productos.";

    }

}


/* =========================================
   MOSTRAR PRODUCTOS EN EL DOM
========================================= */

function mostrarProductos(productos) {

    productosContainer.innerHTML = "";

    productos.forEach(producto => {

        const card = document.createElement("article");

        card.classList.add("card-producto");

        card.innerHTML = `
            <div class="imagen-producto">
                <img src="${producto.imagen}"
                     alt="${producto.titulo}"
                     loading="lazy">
            </div>

            <div class="info-producto">

                <span>${producto.categoria}</span>

                <h3>${producto.titulo}</h3>

                <p>${formatearPrecio(producto.precio)}</p>

                <button type="button"
                        data-id="${producto.id}">
                    Agregar al carrito
                </button>

            </div>
        `;

        productosContainer.appendChild(card);

    });

}


/* =========================================
   FORMATO DE PRECIOS
========================================= */

function formatearPrecio(precio) {

    return precio.toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    });

}


/* =========================================
   INICIAR APLICACIÓN
========================================= */

obtenerProductos();


/* =========================================
   APERTURA Y CIERRE DEL CARRITO
========================================= */

const btnCarrito = document.getElementById("btn-carrito");

const panelCarrito = document.getElementById("carrito");

const cerrarCarrito = document.getElementById("cerrar-carrito");

// Abrir carrito

btnCarrito.addEventListener("click", () => {

    panelCarrito.showModal();

});

// Cerrar carrito

cerrarCarrito.addEventListener("click", () => {

    panelCarrito.close();

});


/* =========================================
   CARRITO DE COMPRAS - LOCALSTORAGE
========================================= */

let carrito = JSON.parse(
    localStorage.getItem("carritoGuitarWorld")
) || [];

const contadorCarrito = document.getElementById("contador-carrito");
const carritoProductos = document.getElementById("carrito-productos");
const carritoTotal = document.getElementById("carrito-total");

/* =========================================
   AGREGAR PRODUCTOS
========================================= */

productosContainer.addEventListener("click", (evento) => {

    const boton = evento.target.closest("button[data-id]");

    if (boton) {
        agregarAlCarrito(boton.dataset.id);
    }

});

function agregarAlCarrito(id) {

    const producto = productos.find(p => p.id === id);

    if (!producto) return;

    const productoExistente = carrito.find(p => p.id === id);

    if (productoExistente) {

        productoExistente.cantidad++;

    } else {

        carrito.push({
            ...producto,
            cantidad: 1
        });

    }

    actualizarCarrito();

    panelCarrito.showModal();

}

/* =========================================
   GUARDAR CARRITO
========================================= */

function guardarCarrito() {

    localStorage.setItem(
        "carritoGuitarWorld",
        JSON.stringify(carrito)
    );

}

/* =========================================
   ACTUALIZAR CARRITO
========================================= */

function actualizarCarrito() {

    guardarCarrito();

    mostrarCarrito();

    actualizarContador();

    calcularTotal();

}

/* =========================================
   MOSTRAR PRODUCTOS DEL CARRITO
========================================= */

function mostrarCarrito() {

    carritoProductos.innerHTML = "";

    if (carrito.length === 0) {

        carritoProductos.textContent = "Tu carrito está vacío.";

        return;

    }

    carrito.forEach(producto => {

        const item = document.createElement("article");

        item.classList.add("carrito-item");

        item.innerHTML = `

            <img src="${producto.imagen}"
                 alt="${producto.titulo}">

            <div class="carrito-item-info">

                <h4>${producto.titulo}</h4>

                <p>${formatearPrecio(producto.precio)}</p>

                <div class="cantidad-controles">

                    <button type="button"
                            data-accion="restar"
                            data-id="${producto.id}"
                            aria-label="Disminuir cantidad de ${producto.titulo}">
                        −
                    </button>

                    <span>${producto.cantidad}</span>

                    <button type="button"
                            data-accion="sumar"
                            data-id="${producto.id}"
                            aria-label="Aumentar cantidad de ${producto.titulo}">
                        +
                    </button>

                </div>

                <p>
                    Subtotal:
                    ${formatearPrecio(
                        producto.precio * producto.cantidad
                    )}
                </p>

                <button type="button"
                        class="btn-eliminar"
                        data-accion="eliminar"
                        data-id="${producto.id}">
                    Eliminar
                </button>

            </div>

        `;

        carritoProductos.appendChild(item);

    });

}

/* =========================================
   CONTROLES DEL CARRITO
========================================= */

carritoProductos.addEventListener("click", (evento) => {

    const boton = evento.target.closest("button[data-accion]");

    if (!boton) return;

    const id = boton.dataset.id;
    const accion = boton.dataset.accion;

    if (accion === "sumar") {
        cambiarCantidad(id, 1);
    }

    if (accion === "restar") {
        cambiarCantidad(id, -1);
    }

    if (accion === "eliminar") {
        eliminarProducto(id);
    }

});

/* =========================================
   MODIFICAR CANTIDADES
========================================= */

function cambiarCantidad(id, cambio) {

    const producto = carrito.find(p => p.id === id);

    if (!producto) return;

    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {

        eliminarProducto(id);

    } else {

        actualizarCarrito();

    }

}

/* =========================================
   ELIMINAR PRODUCTO
========================================= */

function eliminarProducto(id) {

    carrito = carrito.filter(p => p.id !== id);

    actualizarCarrito();

}

/* =========================================
   CONTADOR DINÁMICO
========================================= */

function actualizarContador() {

    const cantidadTotal = carrito.reduce(
        (total, producto) => total + producto.cantidad,
        0
    );

    contadorCarrito.textContent = cantidadTotal;

}

/* =========================================
   CALCULAR TOTAL
========================================= */

function calcularTotal() {

    const total = carrito.reduce(
        (acumulador, producto) =>
            acumulador + producto.precio * producto.cantidad,
        0
    );

    carritoTotal.textContent = formatearPrecio(total);

}

/* =========================================
   VACIAR CARRITO
========================================= */

document.getElementById("vaciar-carrito")
    .addEventListener("click", () => {

        if (carrito.length === 0) return;

        if (confirm("¿Querés vaciar el carrito?")) {

            carrito = [];

            actualizarCarrito();

        }

    });

/* =========================================
   FINALIZAR COMPRA SIMULADA
========================================= */

document.getElementById("finalizar-compra")
    .addEventListener("click", () => {

        if (carrito.length === 0) {

            alert("Tu carrito está vacío.");

            return;

        }

        if (confirm("¿Deseás confirmar la compra?")) {

            carrito = [];

            actualizarCarrito();

            panelCarrito.close();

            alert("¡Gracias por tu compra en Guitar World! Compra simulada correctamente.");

        }

    });

/* =========================================
   RECUPERAR CARRITO AL CARGAR LA PÁGINA
========================================= */

actualizarCarrito();


/* =========================================
   VALIDACIÓN DEL FORMULARIO DE CONTACTO
========================================= */

const formulario = document.getElementById("formulario-contacto");

const mensajeFormulario = document.getElementById("mensaje-formulario");

formulario.addEventListener("submit", (evento) => {

    const nombre = document.getElementById("nombre").value.trim();

    const email = document.getElementById("email").value.trim();

    const mensaje = document.getElementById("mensaje").value.trim();

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validar campos obligatorios

    if (nombre === "" || email === "" || mensaje === "") {

        evento.preventDefault();

        mensajeFormulario.textContent =
            "Por favor, completá todos los campos obligatorios.";

        return;

    }

    // Validar nombre

    if (nombre.length < 3) {

        evento.preventDefault();

        mensajeFormulario.textContent =
            "El nombre debe tener al menos 3 caracteres.";

        return;

    }

    // Validar correo electrónico

    if (!formatoEmail.test(email)) {

        evento.preventDefault();

        mensajeFormulario.textContent =
            "Ingresá un correo electrónico válido.";

        return;

    }

    // Validar mensaje

    if (mensaje.length < 10) {

        evento.preventDefault();

        mensajeFormulario.textContent =
            "El mensaje debe tener al menos 10 caracteres.";

        return;

    }

    // Si todo es correcto, continúa el envío a FormSubmit

    mensajeFormulario.textContent = "";

});
