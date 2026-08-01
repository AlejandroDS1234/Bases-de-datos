import { useState } from "react"
import { ingresar, obtenerUsuario } from "../assets/usuarios/usuarios"
import fondo from "../assets/imagenes/images.jpg"
import { useNavigate } from "react-router-dom"
import { useUser } from "../assets/usuarios/userContext"

function Login() {
    const [usuario, setUsuario] = useState("")
    const [contrasena, setContrasena] = useState("")
    const navigate = useNavigate()
    const { setUser } = useUser()

    return (
        <div className="flex h-screen">
            <form
                className="bg-(--nav-bg) flex h-screen w-80 flex-col justify-center gap-2 p-8"
                onSubmit={(e) => {
                    e.preventDefault()
                    const res = ingresar(usuario, contrasena)
                    if (res.estado) {
                        // Actualizamos el contexto global inmediatamente
                        const datosUsuario = obtenerUsuario(usuario)
                        if (datosUsuario) {
                            setUser(datosUsuario)
                        }
                        alert(res.mensaje)
                        navigate("/inicio")
                    } else {
                        alert(res.mensaje)
                    }
                }}
            >
                <h2 className="text-(--nav-text) text-2xl font-bold">Ingresar</h2>
                <input
                    className="border-b text-(--nav-text)"
                    placeholder="Usuario"
                    onChange={(e) => setUsuario(e.target.value)}
                />
                <input
                    className="border-b text-(--nav-text)"
                    placeholder="Contrasena"
                    onChange={(e) => setContrasena(e.target.value)}
                />
                <button className="hover:bg-(--nav-hover) text-(--nav-text) cursor-pointer rounded-2xl border">
                    Iniciar Sesion
                </button>
            </form>
            <div className="w-full" style={{ backgroundImage: `url(${fondo})` }}>
                <h2 className="bg-(--nav-text) text-4xl font-bold">Coki Clicker</h2>
            </div>
        </div>
    )
}

export default Login;
