import { useUser } from "../assets/usuarios/userContext"
import { click } from "../assets/usuarios/usuarios"
import { useRef, useState } from "react"
import GalletaButton from "../assets/components/botonGalleta"
import BarraLateral from "../assets/components/barraLateral"
import { useNavigate } from "react-router-dom"

function MenuJugadores() {
    const { user, cerrarSesion} = useUser()
    const clicksIniciales = user && "clicks" in user ? user.clicks : 0
    const [clicks, setclick] = useState(clicksIniciales)
    const [potenciadorClicks, setPotenciadorClicks] = useState(1)
    const tiemposClicks = useRef<number[]>([])

    const navigate = useNavigate()

    if (!user) {
        return <div>Sin sesion iniciada</div>
    }

    const usuarioActual = user

    const manejarClickGalleta = () => {
        const ahora = Date.now() 
        const haceDiezSegundos = ahora - 5000
        const valorClick = potenciadorClicks

        tiemposClicks.current = [...tiemposClicks.current, ahora].filter(
            (tiempoClick) => tiempoClick >= haceDiezSegundos
        )

        if (tiemposClicks.current.length >= 60) {
            setPotenciadorClicks(3)
            setTimeout(() => {
                setPotenciadorClicks(1)
            }, 10000)
        } else if (tiemposClicks.current.length >= 30 && potenciadorClicks === 1) {
            setPotenciadorClicks(2)
            setTimeout(() => {
                setPotenciadorClicks(1)
            }, 15000)
        }
        click(usuarioActual.id, valorClick)
        setclick((clicksActuales: number) => clicksActuales + valorClick)
    }

    return (
        <div className="h-screen bg-(--bg-main) flex">
            <BarraLateral>
                <div>Menu { usuarioActual.rol }, hola: {usuarioActual.nombre}</div>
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
                <div>hola { usuarioActual.nombre }</div>
                <GalletaButton action={manejarClickGalleta} cantidad={potenciadorClicks} />
                <div>{clicks}</div>
                <div>X{potenciadorClicks}</div>
            </div>
        </div>
    )
}

export default MenuJugadores;
