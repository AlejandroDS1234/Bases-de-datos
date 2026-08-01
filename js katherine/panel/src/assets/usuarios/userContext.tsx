import { createContext, useContext, useState, useEffect } from "react"
import type { Dispatch, ReactNode, SetStateAction } from "react"
import type { Usuario } from "../../types/types"
import { obtenerUsuario } from "./usuarios"

type UserContextValue = {
    user: Usuario | null;
    setUser: Dispatch<SetStateAction<Usuario | null>>;
    cerrarSesion: () => void;
}

const UserContext = createContext<UserContextValue | null>(null)

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<Usuario | null>(null)

    useEffect(() => {
        const codigo = localStorage.getItem("usuario")
        if (!codigo) {
            return
        }
        const usuario = obtenerUsuario(codigo)
        if (usuario) {
            setUser(usuario)
        }
    }, []) // Se ejecuta solo una vez al cargar la app

    const cerrarSesion = () => {
        localStorage.removeItem("usuario")
        setUser(null)
    }

    return (
        <UserContext.Provider value={{ user, setUser, cerrarSesion }}>
            {children}
        </UserContext.Provider>
    )
}

export function useUser() {
    const context = useContext(UserContext)
    if (!context) {
        throw new Error("useUser debe ser usado dentro de un UserProvider")
    }
    return context
}
