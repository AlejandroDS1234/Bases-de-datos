// document.addEventListener("DOMContentLoaded", ()=>{
//     cambiarColor()
// })

function cambiarColor() {
    let bodya = document.body
    bodya.innerHTML = ""
    for (let i = 0; i<101; i++) {
        bodya.innerHTML += `<p id="parrafo${i}">${i}</p>`
        texto=document.getElementById(`parrafo${i}`)
        texto.style.color = "white"
        texto.style.backgroundColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`

    }
}

document.addEventListener("click", ()=>{
    cambiarColor()
})


