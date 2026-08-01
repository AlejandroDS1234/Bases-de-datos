let tarjetas = document.querySelectorAll(".tarjjeta")
tarjetas.forEach(tarjeta => {
    tarjeta.addEventListener("click", () => {
        dialog(tarjeta)
    })
})

function dialog(elemento) {
    let cuadro = document.createElement("div")
    cuadro.classList.add("tarjeta_expandida")
    let divTexto = document.createElement("div")
    let tarjeta = elemento.children
    for (let tar of tarjeta) {
        if (tar.tagName == "IMG") {
            cuadro.appendChild(tar.cloneNode(true))
        } else {
            divTexto.appendChild(tar.cloneNode(true))
        }
    }
    cuadro.appendChild(divTexto)
    document.body.appendChild(cuadro)
    let fondo= document.createElement("div")
    fondo.addEventListener("click", () => {
            let cuadro = document.querySelector(".tarjeta_expandida")
            cuadro.remove()
            fondo.remove()
    })
    fondo.classList.add("fondo")
    document.body.appendChild(fondo)
}


let productos = document.querySelectorAll(".producto")
productos.forEach(producto => {
    producto.addEventListener("click", () => {
        console.log(producto)
        let id = producto.dataset.id
        let productote = document.getElementById(id)
        console.log(productote)
        productote.classList.remove("oculto")
        let fondo = document.createElement("div")
        fondo.addEventListener("click", () => {
            productote.classList.add("oculto")
            fondo.remove()
        })
        fondo.classList.add("fondo")
        document.body.appendChild(fondo)
    })
})

let botones = document.querySelectorAll(".btcarrito")
botones.forEach(boton => {
    boton.addEventListener("click", async () => {
        let id = boton.dataset.id
        let cantidad = document.getElementById("cantidad").value
        let datos = {
            id: id,
            cantidad: cantidad && cantidad > 0? cantidad : 1
        }
        let res = await fetch("/carrito/añadir", {method: "POST", headers: {"Content-Type":"application/json"} ,body: JSON.stringify(datos)})
        let mensag = await res.json()
        mensaje(mensag.mensaje)
    })
})

let carrito =  document.getElementById("formCarrito")
carrito.addEventListener("submit", async (e) => {
    console.log("aaaaaaaaaaaaaa")
    e.preventDefault()
    let form = new FormData(carrito)
    console.log(form)
    let res = await fetch("/pagar", {method: "POST", body: form})
    let mensag = await res.json()
    mensaje(mensag.mensaje)
})
 

function mensaje(mensaje) {
    alert(mensaje)
}











