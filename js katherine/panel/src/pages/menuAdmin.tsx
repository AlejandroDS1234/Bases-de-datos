import { useUser } from "../assets/usuarios/userContext"
import { click, usuariosRegistrados } from "../assets/usuarios/usuarios"
import GalletaButton from "../assets/components/botonGalleta"
import BarraLateral from "../assets/components/barraLateral"
import { useNavigate } from "react-router-dom"
import {  useState } from "react"


function MenuAdmin() {
    const { user, cerrarSesion } = useUser()
    const navigate = useNavigate()
    const [ usuarios, setUsuario ] = useState(usuariosRegistrados)

    const clickGalleta = (id: string) => {
        click(id)
        setUsuario((usuariosActuales) => {
            const copia = { ...usuariosActuales };
            for (const clave in copia) {
                const usuario = copia[clave as keyof typeof copia];
                if (usuario.id === id && "clicks" in usuario) {
                copia[clave as keyof typeof copia] = {
                    ...usuario,
                    clicks: usuario.clicks + 1,
                };
                }   
            }
            return copia;
        });
    }

    if (!user) {
        return <div>Sin sesion iniciada</div>
    }

    return (
          <div className="h-screen bg-(--bg-main) flex">
            <BarraLateral>
                <div>Menu { user.rol }: hola {user.nombre}</div>
                <button
                    onClick={() => {
                        cerrarSesion()
                        navigate("/")
                    }}
                    className="hover:bg-(--nav-hover) text-(--nav-text) cursor-pointer rounded-2xl border mt-auto"
                    >
                    Cerrar Sesion
                </button>
            </BarraLateral>
            <div className="w-full p-5">
                <p>clicks</p>
                <div className="flex gap-5">
                    {Object.values(usuarios).map((usuario) => {
                        if (typeof usuario === "string") {
                            return <div key={usuario}>{usuario}</div>
                        }

                        return (
                            <div key={usuario.id} className="border p-3 w-30 flex flex-col items-center gap-3">
                                <div>{usuario.nombre}</div>
                                {"clicks" in usuario ? (
                                    <>
                                    <GalletaButton action={() => clickGalleta(usuario.id)} cantidad={1} />
                                    <p>{usuario.clicks}</p>
                                    </>
                                ): (
                                    <p>Admin</p>
                                )}
                                
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default MenuAdmin;
