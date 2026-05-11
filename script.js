let fila = JSON.parse(localStorage.getItem("turnos")) || [];
let contadorTurno = JSON.parse(localStorage.getItem("contadorTurno")) || 1;

// ELEMENTOS
const input = document.getElementById("nombreInput");
const btnAnotar = document.getElementById("btnAnotar");
const btnAtender = document.getElementById("btnAtender");
const btnReiniciar = document.getElementById("btnReiniciar");
const btnPausa = document.getElementById("btnPausa");

const visor = document.querySelector("#clienteActual");
const lista = document.getElementById("lista");
const panel = document.getElementById("panelEntrada");
const contador = document.getElementById("contador");
const mensaje = document.getElementById("mensaje");

// MENSAJES UX
function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = tipo;

    setTimeout(() => {
        mensaje.textContent = "";
    }, 2000);
}

// GUARDAR
function guardarDatos() {
    localStorage.setItem("turnos", JSON.stringify(fila));
    localStorage.setItem("contadorTurno", JSON.stringify(contadorTurno));
}

// ACTUALIZAR LISTA
function actualizarLista() {
    lista.innerHTML = "";

    fila.forEach(cliente => {
        const li = document.createElement("li");
        li.textContent = `Turno ${cliente.turno} - ${cliente.nombre}`;
        lista.appendChild(li);
    });

    contador.textContent = `Clientes en espera: ${fila.length}`;
}

// INICIO
actualizarLista();
input.focus();

// ANOTAR
btnAnotar.addEventListener("click", () => {
    const nombre = input.value.trim();

    if (nombre === "") {
        mostrarMensaje("Ingrese un nombre", "error");
        return;
    }

    const existe = fila.some(cliente =>
        cliente.nombre.toLowerCase() === nombre.toLowerCase()
        );

        if (existe) {
            mostrarMensaje("Ese nombre ya esta en la lista", "error");
            return;
        }

    const hora = new Date().toLocaleTimeString();

    fila.push({
        turno: contadorTurno,
        nombre: nombre,
        hora: hora
    });

    contadorTurno++;
    input.value = "";
    actualizarLista();
    guardarDatos();
    input.focus();

    mostrarMensaje("Cliente anotado correctamente", "exito");
});

// ENTER PARA ANOTAR
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        btnAnotar.click();
    }
});

// ATENDER
btnAtender.addEventListener("click", () => {
    if (fila.length > 0) {
        const atendido = fila.shift();
        visor.textContent = `Turno ${atendido.turno} - ${atendido.nombre}`;
        actualizarLista();
        guardarDatos();

        mostrarMensaje("Cliente atendido", "exito");
    } else {
        mostrarMensaje("No hay clientes en espera", "error");
    }
});

// REINICIAR
btnReiniciar.addEventListener("click", () => {

    const confirmar = confirm("¿Estas seguro que queres reinciar? Se perderan todos los turnos")

    if (!confirmar) return;

    localStorage.removeItem("turnos");
    localStorage.removeItem("contadorTurno");

    fila = [];
    contadorTurno = 1;
    visor.textContent = "---";
    actualizarLista();

    mostrarMensaje("Sistema reiniciado", "exito");
});

// PAUSA
btnPausa.addEventListener("click", () => {
    panel.classList.toggle("pausado");

    if (panel.classList.contains("pausado")) {
        btnPausa.textContent = "Reanudar Entrada";
        mostrarMensaje("Entrada pausada", "error");
    } else {
        btnPausa.textContent = "Pausar Entrada";
        mostrarMensaje("Entrada reanudada", "exito");
    }
});