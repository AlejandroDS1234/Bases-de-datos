imagenes=[
    "https://tvazteca.brightspotcdn.com/dims4/default/fa7a719/2147483647/strip/true/crop/1920x1080+0+0/resize/1200x675!/format/webp/quality/90/?url=http%3A%2F%2Ftv-azteca-brightspot.s3.amazonaws.com%2F38%2Fe6%2F7b33cdd042d5a378d56a7f81fa73%2Fperritos-primeros-auxilios.jpg",
    "https://plus.unsplash.com/premium_photo-1707410048990-c9e0fb4e3956?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1546527868-ccb7ee7dfa6a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1618359057154-e21ae64350b6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
]

let temaColor="claro"
let tipoColor=0

colores_claros=[
    {"--color_fondo": "#8ac3ec", "--color_bordes": "#f0f0f0", "--color_botones": "#03b5b2", "--color_botones_hover": "#054274", "--color_texto": "#000"},
    {"--color_fondo": "#e3d4d0", "--color_bordes": "#000", "--color_botones": "#b2b9bf", "--color_botones_hover": "#7a8d9b", "--color_texto": "#000"}
]

colores_oscuros=[
    {"--color_fondo": "#0f1c2a", "--color_bordes": "#2a3a4a", "--color_botones": "#0a7c7a", "--color_botones_hover": "#129c99", "--color_texto": "#fff"},
    {"--color_fondo": "#1a1716", "--color_bordes": "#3a3533", "--color_botones": "#5c6a75", "--color_botones_hover": "#7f909c", "--color_texto": "#fff"}
]
frases=[
    "Perritos con JavaScript",
    "Funciones con JavaScript",
    "Diseño con JavaScript",
]

function cambiarImagen() {
    let imagen = document.querySelector(".imagen_principal");
    let indice = imagenes.indexOf(imagen.src);
    if (indice === imagenes.length - 1) {
        imagen.src = imagenes[0];
    } else {
        imagen.src = imagenes[indice + 1];
    }    
}

function cambiarTexto() {
    let titulo = document.querySelector("h1");
    let indice = frases.indexOf(titulo.textContent);
    if (indice === frases.length - 1) {
        titulo.textContent = frases[0];
    } else {
        titulo.innerText = frases[indice + 1];
    }
}    

function cambiarDiseño() {
    let documento = document.documentElement;
    if (temaColor === "claro") {
        if (tipoColor === 0) {
            tipoColor = 1;
            for (let [clave, valor] of Object.entries(colores_claros[tipoColor])) {
                documento.style.setProperty(clave, valor);
                
            };
        } else {
            tipoColor = 0;
            for (let [clave, valor] of Object.entries(colores_claros[tipoColor])) {
                documento.style.setProperty(clave, valor);
            };
        }
    } else {
        if (tipoColor === 0) {
            tipoColor = 1;
            for (let [clave, valor] of Object.entries(colores_oscuros[tipoColor])) {
                documento.style.setProperty(clave, valor);
            };
        } else {
            tipoColor = 0;
            for (let [clave, valor] of Object.entries(colores_oscuros[tipoColor])) {
                documento.style.setProperty(clave, valor);
            };
        }
    }
}

function tema() {
    let documento = document.documentElement;
    if (temaColor === "claro") {
        temaColor = "oscuro";
        for (let [clave, valor] of Object.entries(colores_oscuros[tipoColor])) {
            documento.style.setProperty(clave, valor);
        };
    } else {
        temaColor = "claro";
        for (let [clave, valor] of Object.entries(colores_claros[tipoColor])) {
            documento.style.setProperty(clave, valor);
        };
    }
}


function crearBotones() {
    let contenedor = document.querySelector(".diseño");
    if (contenedor.children.length > 0) {
        contenedor.innerHTML = "";
        return;
    }
    let boton = document.createElement("button");
    boton.textContent = "Cambiar Diseño";
    boton.addEventListener("click", cambiarDiseño);
    contenedor.appendChild(boton);

    let boton2 = document.createElement("button");
    boton2.textContent = "Cambiar Tema";
    boton2.addEventListener("click", tema);
    contenedor.appendChild(boton2);
}


