// alert("Bienvenido a la calculadora de notas")
// let nombre = prompt("¿Cual es tu nombre?")

// let nota1 = Number(prompt("Ingresa la nota 1"))
// let nota2 = Number(prompt("Ingresa la nota 2"))
// let nota3 = Number(prompt("Ingresa la nota 3"))

// let promedio = (nota1 + nota2 + nota3) / 3

// alert(`${nombre}, tu promedio es: ${promedio}`)

// if (promedio >= 3) {
//     alert("Aprobaste")
// } else {
//     alert("Debes mejorar")
// }

function calcular() {
    let nombre = document.getElementById("nombre").value
    let nota1 = Number(document.getElementById("nota1").value)
    let nota2 = Number(document.getElementById("nota2").value)
    let nota3 = Number(document.getElementById("nota3").value)

    let resultado = document.getElementById("resultado")

    if (nombre.trim() === "") {
        resultado.innerHTML = "Por favor, ingresa tu nombre"
        resultado.style.color = "red"
        return
    }

    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        resultado.innerHTML = "Por favor, ingresa las notas numericas"
        resultado.style.color = "red"
        return
    }


    if (nota1 < 1 || nota1 > 5 || nota2 < 1 || nota2 > 5 || nota3 < 1 || nota3 > 5) {
        resultado.innerHTML = "Las notas deben estar entre 1 y 5."
        resultado.style.color = "red"
        return
    }

    let promedio = (nota1 + nota2 + nota3) / 3

    if (promedio >= 3) {
        resultado.innerText = `Aprendiz ${nombre}, tu promedio es: ${promedio.toFixed(2)} ¡¡¡Aprobaste!!!`
        resultado.style.color = "green"
    } else {
        resultado.innerText = `${nombre}, tu promedio es: ${promedio.toFixed(2)} Debes mejorar :(`
        resultado.style.color = "red"
    }

}