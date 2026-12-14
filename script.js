const TELEFONO_WHATSAPP = "59170000000";

let carrito = [];
let descuentoPorcentaje = 0;
let ambienteEncendido = false;

const infoSectores = {
    centro: {
        badge: "Núcleo Sistémico",
        titulo: "Momento Dulce — Cliente y Calidad del Horno",
        descripcion: "Todo el sistema administrativo y productivo gira en torno a entregar productos frescos, ricos y puntuales, recogiendo la retroalimentación del cliente para mejorar día a día.",
        flujo: "Entrada (insumos y pedidos) → Proceso (horneo, pastelería y gestión) → Salida (productos y satisfacción) → Retroalimentación."
    },
    direccion: {
        badge: "Sector 1 · Dirección y Administración",
        titulo: "Ademar — Dirección y Administración",
        descripcion: "Lidera la planeación, toma de decisiones estratégicas, presupuestos, control de costos y coordinación general de la panadería.",
        flujo: "Coordina metas y recursos con Producción, Pastelería, Ventas y Logística."
    },
    horneo: {
        badge: "Sector 2 · Horneo y Producción",
        titulo: "Mauro Dorian — Horneo y Producción",
        descripcion: "Gestiona las masas, tiempos de fermentación, horneado diario, control de temperatura y frescura de los panes y productos horneados.",
        flujo: "Recibe requerimientos de demanda y abastece de productos frescos a Ventas y Logística."
    },
    pasteleria: {
        badge: "Sector 3 · Pastelería y Decoración",
        titulo: "Valeria Mendoza — Pastelería y Decoración",
        descripcion: "Se encarga de tortas, rellenos, masas dulces, acabados y presentaciones especiales para pedidos o vitrina.",
        flujo: "Sincroniza preparaciones especiales con Horneado y pedidos confirmados por Ventas."
    },
    ventas: {
        badge: "Sector 4 · Ventas y E-Commerce",
        titulo: "Diego Quispe — Ventas y E-Commerce",
        descripcion: "Administra el catálogo web, el carrito, los encargos y sorteos por WhatsApp, la atención al cliente y la comunicación comercial.",
        flujo: "Canaliza pedidos, consultas y reseñas de clientes hacia Dirección, Producción y Logística."
    },
    logistica: {
        badge: "Sector 5 · Logística y Calidad",
        titulo: "Camila Rojas — Logística y Calidad",
        descripcion: "Supervisa el empaque adecuado, el control de stock de insumos/empaques, la higiene del proceso y el despacho oportuno.",
        flujo: "Garantiza que cada pedido salga bien empacado y llegue a tiempo al cliente."
    }
};

function seleccionarSector(clave) {
    const dato = infoSectores[clave];
    if (!dato) return;

    document.querySelectorAll(".nodo-circular").forEach(btn => {
        btn.classList.toggle("activo", btn.getAttribute("data-sector") === clave);
    });

    document.getElementById("sectorBadge").textContent = dato.badge;
    document.getElementById("sectorTitulo").textContent = dato.titulo;
    document.getElementById("sectorDescripcion").textContent = dato.descripcion;
    document.getElementById("sectorFlujo").textContent = dato.flujo;
}

function toggleOrganigrama() {
    const box = document.getElementById("organigramaBox");
    const btn = document.getElementById("btnToggleOrganigrama");
    const estaOculto = box.style.display === "none";

    if (estaOculto) {
        box.style.display = "block";
        btn.innerHTML = '<i class="fa-solid fa-eye-slash"></i> Ocultar organigrama circular';
    } else {
        box.style.display = "none";
        btn.innerHTML = '<i class="fa-solid fa-eye"></i> Mostrar organigrama circular';
    }
}

/* BOTÓN VER MÁS / VER MENOS EN PRODUCTOS */
function toggleDescripcion(boton) {
    const tarjetaBody = boton.closest(".tarjeta-body");
    const descripcion = tarjetaBody ? tarjetaBody.querySelector(".descripcion") : boton.previousElementSibling;
    if (!descripcion) return;

    const estaColapsada = descripcion.classList.contains("descripcion-corta");
    if (estaColapsada) {
        descripcion.classList.remove("descripcion-corta");
        boton.textContent = "Ver menos";
    } else {
        descripcion.classList.add("descripcion-corta");
        boton.textContent = "Ver más";
    }
}

/* BUSCADOR Y FILTROS */
function filtrarProductos(event) {
    const inputEl = document.getElementById("buscadorProductos");
    const termino = inputEl.value.trim().toLowerCase();
    const btnLimpiar = document.getElementById("btnLimpiarBusqueda");
    const sinResultados = document.getElementById("sinResultados");
    const textoSinResultados = document.getElementById("textoSinResultados");
    const tarjetas = document.querySelectorAll(".tarjeta");

    if (btnLimpiar) {
        btnLimpiar.style.display = termino.length > 0 ? "inline-flex" : "none";
    }

    let visibles = 0;
    tarjetas.forEach(tarjeta => {
        const nombre = (tarjeta.getAttribute("data-nombre") || "").toLowerCase();
        const titulo = (tarjeta.querySelector("h3")?.textContent || "").toLowerCase();
        const coincide = !termino || nombre.includes(termino) || titulo.includes(termino);
        tarjeta.style.display = coincide ? "flex" : "none";
        if (coincide) visibles++;
    });

    if (sinResultados) {
        if (visibles === 0 && termino) {
            textoSinResultados.textContent = `No encontramos productos que coincidan con "${inputEl.value.trim()}".`;
            sinResultados.style.display = "block";
        } else {
            sinResultados.style.display = "none";
        }
    }

    if (event && event.key === "Enter") {
        ejecutarBusqueda();
    }
}

function ejecutarBusqueda() {
    const inputEl = document.getElementById("buscadorProductos");
    const termino = inputEl.value.trim();

    if (!termino) {
        inputEl.focus();
        mostrarNotificacion("Escribe un pan, torta o combo para buscar");
        return;
    }

    filtrarProductos();
    const seccionProductos = document.getElementById("productos");
    if (seccionProductos) {
        seccionProductos.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function limpiarBusqueda() {
    const inputEl = document.getElementById("buscadorProductos");
    inputEl.value = "";
    document.querySelectorAll(".btn-filtro").forEach((btn, idx) => {
        btn.classList.toggle("active", idx === 0);
    });
    filtrarProductos();
    inputEl.focus();
}

function filtrarCategoria(categoria, boton) {
    document.querySelectorAll(".btn-filtro").forEach(btn => btn.classList.remove("active"));
    boton.classList.add("active");

    const tarjetas = document.querySelectorAll(".tarjeta");
    tarjetas.forEach(tarjeta => {
        const categorias = tarjeta.getAttribute("data-categoria");
        tarjeta.style.display = (categoria === "todos" || categorias.includes(categoria)) ? "flex" : "none";
    });
}

/* AMBIENTE DE HORNO CON CAMPANILLA SUAVE (WEB AUDIO API) */
function tocarCampanillaHorno() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(660, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(990, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.55);
    } catch (e) {
        // Ignorar si el navegador bloquea audio
    }
}

function toggleAmbiente() {
    const hero = document.getElementById("inicio");
    const btn = document.getElementById("btnAudio");
    ambienteEncendido = !ambienteEncendido;

    if (ambienteEncendido) {
        hero.classList.add("ambiente-activo");
        btn.classList.add("activo");
        btn.innerHTML = '<i class="fa-solid fa-fire-flame-curved"></i> Ambiente de Horno: On';
        tocarCampanillaHorno();
        mostrarNotificacion("Ambiente cálido de horno activado");
    } else {
        hero.classList.remove("ambiente-activo");
        btn.classList.remove("activo");
        btn.innerHTML = '<i class="fa-solid fa-fire-flame-curved"></i> Ambiente de Horno: Off';
    }
}

/* CARRITO DE COMPRAS */
function abrirCarrito() {
    document.getElementById("panelCarrito").classList.add("abierto");
    document.getElementById("carritoOverlay").classList.add("activo");
}

function toggleCarrito() {
    document.getElementById("panelCarrito").classList.toggle("abierto");
    document.getElementById("carritoOverlay").classList.toggle("activo");
}

function agregarAlCarrito(nombre, precio) {
    const existente = carrito.find(item => item.nombre === nombre);
    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }
    actualizarCarritoUI();
    abrirCarrito();
    mostrarNotificacion(`"${nombre}" agregado a tu canasta`);
}

function cambiarCantidad(index, cambio) {
    carrito[index].cantidad += cambio;
    if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
    }
    actualizarCarritoUI();
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarritoUI();
}

function vaciarCarrito() {
    carrito = [];
    descuentoPorcentaje = 0;
    const estadoCupon = document.getElementById("estadoCupon");
    if (estadoCupon) estadoCupon.textContent = "";
    actualizarCarritoUI();
}

function aplicarCupon() {
    const codigo = document.getElementById("inputCupon").value.trim().toUpperCase();
    const estadoCupon = document.getElementById("estadoCupon");

    if (codigo === "HORNO10" || codigo === "DULCE10") {
        descuentoPorcentaje = 10;
        estadoCupon.style.color = "#2e8b57";
        estadoCupon.textContent = "Cupón aplicado: 10% de descuento.";
    } else {
        descuentoPorcentaje = 0;
        estadoCupon.style.color = "#a33220";
        estadoCupon.textContent = "Código no válido. Prueba con HORNO10.";
    }
    actualizarCarritoUI();
}

function actualizarCarritoUI() {
    const listaCarrito = document.getElementById("listaCarrito");
    const contadorCarrito = document.getElementById("contadorCarrito");
    const resumenUnidades = document.getElementById("resumenUnidades");
    const totalCarrito = document.getElementById("totalCarrito");

    listaCarrito.innerHTML = "";
    let totalUnidades = 0;
    let subtotalGeneral = 0;

    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<p class="carrito-vacio">Tu canasta está vacía. Agrega panes o postres del catálogo.</p>';
    } else {
        carrito.forEach((item, index) => {
            totalUnidades += item.cantidad;
            const subtotal = item.precio * item.cantidad;
            subtotalGeneral += subtotal;

            const div = document.createElement("div");
            div.className = "item-carrito";
            div.innerHTML = `
                <div class="item-info">
                    <h4>${escapeHTML(item.nombre)}</h4>
                    <span>${item.precio} Bs. x ${item.cantidad} = ${subtotal} Bs.</span>
                </div>
                <div class="item-controles">
                    <button type="button" class="btn-cant" onclick="cambiarCantidad(${index}, -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button type="button" class="btn-cant" onclick="cambiarCantidad(${index}, 1)">+</button>
                    <button type="button" class="btn-eliminar-item" onclick="eliminarDelCarrito(${index})" title="Eliminar">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
            listaCarrito.appendChild(div);
        });
    }

    const totalFinal = descuentoPorcentaje > 0
        ? Math.round(subtotalGeneral * (1 - descuentoPorcentaje / 100))
        : subtotalGeneral;

    contadorCarrito.textContent = totalUnidades;
    if (resumenUnidades) resumenUnidades.textContent = totalUnidades;
    totalCarrito.textContent = descuentoPorcentaje > 0
        ? `${totalFinal} Bs. (-10%)`
        : `${totalFinal} Bs.`;
}

function finalizarCompraCarrito() {
    if (carrito.length === 0) {
        mostrarNotificacion("Agrega al menos un producto a la canasta primero.");
        return;
    }

    let mensaje = "Hola Momento Dulce! 👋 Quisiera hacer este pedido:\n\n";
    let subtotalGeneral = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        subtotalGeneral += subtotal;
        mensaje += `🥖 *${item.nombre}* (x${item.cantidad}) - ${subtotal} Bs.\n`;
    });

    const totalFinal = descuentoPorcentaje > 0
        ? Math.round(subtotalGeneral * (1 - descuentoPorcentaje / 100))
        : subtotalGeneral;

    if (descuentoPorcentaje > 0) {
        mensaje += `\n🏷️ *Descuento aplicado:* 10% (HORNO10)`;
    }
    mensaje += `\n💰 *Total a pagar: ${totalFinal} Bs.*`;

    const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
}

function mostrarNotificacion(texto) {
    const toast = document.getElementById("toastNotificacion");
    document.getElementById("toastTexto").textContent = texto;
    toast.classList.add("mostrar");
    setTimeout(() => toast.classList.remove("mostrar"), 2400);
}

/* ENCARGOS */
function enviarEncargo() {
    const tipo = document.getElementById("tipoEncargo").value;
    const cliente = document.getElementById("detalleCliente").value.trim();
    const monto = document.getElementById("presupuestoEncargo").value;
    const mensajeEl = document.getElementById("mensajeEncargo");

    if (!tipo || !cliente || !monto) {
        mensajeEl.style.color = "#a33220";
        mensajeEl.textContent = "Completa todos los campos del encargo.";
        return;
    }

    mensajeEl.style.color = "#2e8b57";
    mensajeEl.textContent = "¡Redirigiendo a WhatsApp para coordinar tu encargo!";

    const textoWA = `Hola Momento Dulce! 🥐 Quiero consultar un encargo:\n- *Tipo:* ${tipo}\n- *Cliente / Zona:* ${cliente}\n- *Presupuesto:* ${monto}`;
    const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(textoWA)}`;
    setTimeout(() => window.open(url, "_blank"), 800);
}

/* SORTEO */
function inscribirSorteo(event) {
    event.preventDefault();
    const nombre = document.getElementById("sorteoNombre").value.trim();
    const preferencia = document.getElementById("sorteoPreferencia").value;
    const horario = document.getElementById("sorteoHorario").value;

    const textoWA = `Hola Momento Dulce! 🎁 Quiero participar en el *Sorteo Canasta Matinal*:\n- *Nombre:* ${nombre}\n- *Preferencia:* ${preferencia}\n- *Horario:* ${horario}`;
    const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(textoWA)}`;

    mostrarNotificacion("Redirigiendo a WhatsApp para registrar tu participación...");
    setTimeout(() => window.open(url, "_blank"), 700);
}

/* COMENTARIOS */
const comentariosIniciales = [
    {
        nombre: "Sofía Mamani",
        estrellas: 5,
        fecha: "Hace 2 días",
        texto: "El pan de masa madre tiene una corteza súper rica y llega bien fresco. Los rollos de canela son imperdibles."
    },
    {
        nombre: "Rodrigo Condori",
        estrellas: 5,
        fecha: "Hace 4 días",
        texto: "Pedimos el Combo Desayuno y una torta tres leches para la oficina; todo muy bien presentado y a tiempo."
    }
];

let comentarios = JSON.parse(localStorage.getItem("momento_dulce_comentarios")) || comentariosIniciales;

function renderizarComentarios() {
    const contenedor = document.getElementById("listaComentarios");
    if (!contenedor) return;

    contenedor.innerHTML = "";
    comentarios.forEach(item => {
        const inicial = item.nombre.charAt(0).toUpperCase();
        const estrellas = "⭐".repeat(item.estrellas);

        const card = document.createElement("div");
        card.className = "comentario-card";
        card.innerHTML = `
            <div class="comentario-header">
                <div class="comentario-autor">
                    <div class="avatar-usuario">${inicial}</div>
                    <div>
                        <strong>${escapeHTML(item.nombre)}</strong>
                        <small>${escapeHTML(item.fecha)}</small>
                    </div>
                </div>
                <div>${estrellas}</div>
            </div>
            <p class="comentario-texto">${escapeHTML(item.texto)}</p>
        `;
        contenedor.appendChild(card);
    });
}

function agregarComentario(event) {
    event.preventDefault();
    const nombre = document.getElementById("nombreUsuario").value.trim();
    const estrellas = parseInt(document.getElementById("calificacionUsuario").value, 10);
    const texto = document.getElementById("textoComentario").value.trim();

    if (!nombre || !texto) return;

    comentarios.unshift({
        nombre,
        estrellas,
        fecha: "Recién publicado",
        texto
    });
    localStorage.setItem("momento_dulce_comentarios", JSON.stringify(comentarios));
    renderizarComentarios();
    document.getElementById("formComentario").reset();
    mostrarNotificacion("¡Gracias por compartir tu opinión!");
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, tag => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;"
    }[tag]));
}

document.addEventListener("DOMContentLoaded", renderizarComentarios);