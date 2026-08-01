let enviarComentario = document.getElementById("contactanos")
enviarComentario.addEventListener("submit", (e) => {
    e.preventDefault()
    let name = document.getElementById("name").value
    let opinion = document.getElementById("opinion").value

    if (name === "" || opinion === "") {
        alert("Mensaje no enviado \n \n Datos vacios")
        return
    }

    alert(`${name} \n Comento: ${opinion}`)
})