let formulario = document.getElementById("agregar_productos");

function mensaje(mensaje) {
    alert(mensaje)
}

async function productos_lista() {
    let pro = await fetch("/productos")
    let lista = document.getElementById("productos_agregados")
    lista.innerHTML = ""
    let lista_productos = await pro.json()
    lista_productos.forEach(producto => {
        let html = `
            <div class="producto">
                <h4>${producto.nombre_producto}</h4>
                <p>precio: COP ${producto.precio}</p>
                <small>categoria: ${producto.nombre_categoria}</small>
                <br>
                <small>id: ${producto.id_producto}</small>
            </div>
        `
        lista.innerHTML += html
    });
}

document.addEventListener("DOMContentLoaded", productos_lista())

formulario.addEventListener("submit", async (e) => {
    e.preventDefault()
    let id_producto = document.getElementById("id_producto").value
    let nombre_producto = document.getElementById("nombre_producto").value
    let precio_producto = document.getElementById("precio_producto").value
    let categoria_productos = document.getElementById("categoria_producto").value
    if (!id_producto || !nombre_producto || !precio_producto || !categoria_productos) {
        mensaje("Todos los campos son obligatorios")
        return
    }

    if (length.id_producto > 6) {
        mensaje("El id del producto no puede tener mas de 6 caracteres")
    }

    if (length.nombre_producto > 50) {
        mensaje("El nombre del producto no puede tener mas de 50 caracteres")
    }

    if (parseInt(precio_producto) > 10000000) {
        mensaje("El precio dzel producto no puede ser mayor a COP 10.000.000")
    }


    let datos = {
        "id_producto": id_producto,
        "nombre": nombre_producto,
        "precio": precio_producto,
        "categoria": categoria_productos
    }
    let pro = await fetch("/agregar_producto", { method: "POST", body: JSON.stringify(datos), headers: { "Content-Type": "application/json" } })
    let res = await pro.json()
    mensaje(res.mensaje)
    productos_lista()
})