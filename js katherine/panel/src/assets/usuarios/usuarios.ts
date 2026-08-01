// represent al backend
import type { Usuario } from "../../types/types";

const usuarios = {
  user1: {
    id: "user1",
    rol: "admin",
    nombre: "pepito",
    contrasena: "12345678Admin",
  },
  user2: {
    id: "user2",
    rol: "clicker",
    nombre: "maria",
    clicks: 0,
    contrasena: "12345678",
  },
  user3: {
    id: "user3",
    rol: "tecnico",
    nombre: "pepita",
    clicks: 0,
    contrasena: "12345678",
  },
} satisfies Record<string, Usuario>;

export function existeUsuario(nombre: string): nombre is keyof typeof usuarios {
  return nombre in usuarios;
}

export function obtenerUsuario(nombre: string): Usuario | null {
  if (!existeUsuario(nombre)) {
    return null;
  }
  return usuarios[nombre];
}

export function usuariosRegistrados() {
  return usuarios;
}
export function click(user: string, click: number = 1) {
  const usuario = usuarios[user as keyof typeof usuarios];
  if ("clicks" in usuario) {
    usuario.clicks += click;
  }
}

export function ingresar(nombre: string, contrasena: string) {
  if (!existeUsuario(nombre)) {
    return { mensaje: "No existe", estado: false };
  }

  if (usuarios[nombre].contrasena !== contrasena) {
    return { mensaje: "Contrasena incorrecta", estado: false };
  }
  console.log("ingresado");
  localStorage.setItem("usuario", nombre);
  console.log(localStorage.getItem("usuario"));
  return { mensaje: "Bienvenido", estado: true };
}
