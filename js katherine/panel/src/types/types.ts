export type Admin = {
  id: string;
  rol: "admin";
  nombre: string;
  contrasena: string;
};

export type UsuarioConClicks = {
  id: string;
  rol: "clicker" | "tecnico";
  nombre: string;
  clicks: number;
  contrasena: string;
};

export type Usuario = Admin | UsuarioConClicks;
