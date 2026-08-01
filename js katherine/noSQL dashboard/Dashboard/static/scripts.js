const nombreInput = document.getElementById("busqueda-nombre");
const fichaInput = document.getElementById("busqueda-ficha");
const ciudadInput = document.getElementById("busqueda-ciudad");
const ordenRadios = document.querySelectorAll('input[name="orden"]');

async function fetchData() {
    let pro = await fetch("/filtrar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre: nombreInput.value || null,
            ficha: fichaInput.value || null,
            ciudad: ciudadInput.value || null,
            orden: document.querySelector('input[name="orden"]:checked')?.value || null
        })
    });
    let res = await pro.json();
    console.log(res);
    return res;
}

function llenarTabla(data) {
    const tabla = document.getElementById("datos-tabla");
    tabla.innerHTML = "";
    data.forEach((aprendiz) => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${aprendiz.nombre}</td>
            <td>${aprendiz.edad}</td>
            <td>${aprendiz.ciudad}</td>
            <td>${aprendiz.ficha}</td>
            <td>${aprendiz.programa}</td>
            <td>${aprendiz.promedio}</td>
            <td>${aprendiz.estado}</td>
        `;
        tabla.appendChild(fila);
    });
}

function llenarCards(data) {
    const totalAprendices = document.getElementById("total-aprendices");
    const promedioGeneral = document.getElementById("promedio-general");

    totalAprendices.textContent = data.total_aprendices || 0;
    promedioGeneral.textContent = data.promedio_nota || 0;
}

let graficaEstado = null;

function llenarGrafica(data) {
    const ctx = document.getElementById("grafica").getContext("2d");

    if (graficaEstado) {
        // Actualizar los datos
        graficaEstado.data.datasets[0].data = [
            data.activos,
            data.seguimiento,
            data.retirados
        ];

        // Si también cambian las etiquetas:
        // graficaEstado.data.labels = ['Activo', 'Seguimiento', 'Retirado'];

        graficaEstado.update();
        return;
    }

    // Crear la gráfica solo la primera vez
    graficaEstado = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Activo", "Seguimiento", "Retirado"],
            datasets: [{
                label: "Ventas ($)",
                data: [
                    data.activos,
                    data.seguimiento,
                    data.retirados
                ],
                backgroundColor: [
                    "#5cd65c",
                    "#0099cc",
                    "#526b77"
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}

async function actualizarDatos() {
    let data = await fetchData();
    llenarTabla(data.datos);
    llenarCards(data);
    llenarGrafica(data.cantidad_tipos_aprendices)
}

actualizarDatos();

nombreInput.addEventListener("input", () => {
    const timer = setTimeout(() => {
        actualizarDatos();
    }, 500);
    return () => clearTimeout(timer);
});

fichaInput.addEventListener("input", actualizarDatos);
ciudadInput.addEventListener("input", actualizarDatos);
ordenRadios.forEach((radio) => {
    radio.addEventListener("change", actualizarDatos);
});