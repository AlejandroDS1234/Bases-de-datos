import { useUser } from "../assets/usuarios/userContext"
import { click } from "../assets/usuarios/usuarios"
import { useEffect, useRef, useState } from "react"
import GalletaButton from "../assets/components/botonGalleta"
import BarraLateral from "../assets/components/barraLateral"
import { useNavigate } from "react-router-dom"

function MenuTecnicos() {
    const { user, cerrarSesion } = useUser()
    const clicksIniciales = user && "clicks" in user ? user.clicks : 0
    const [clicks, setclick] = useState(clicksIniciales)
    const [maquina, setMaquina] = useState(false)
    const [objetivoMaquina, setObjetivoMaquina] = useState(clicksIniciales + 50)
    const intervaloMaquina = useRef<ReturnType<typeof setInterval> | null>(null)
    const timeoutMaquina = useRef<ReturnType<typeof setTimeout> | null>(null)
    const maquinaActivaRef = useRef(false)

    const navigate = useNavigate()

    if (!user) {
        return <div>Sin sesion iniciada</div>
    }

    const usuarioActual = user

    const activarMaquina = () => {
        if (maquinaActivaRef.current) {
            return
        }

        maquinaActivaRef.current = true

        if (intervaloMaquina.current) {
            clearInterval(intervaloMaquina.current)
            intervaloMaquina.current = null
        }

        if (timeoutMaquina.current) {
            clearTimeout(timeoutMaquina.current)
            timeoutMaquina.current = null
        }

        setMaquina(true)

        intervaloMaquina.current = setInterval(() => {
            click(usuarioActual.id, 2)
            setclick((clicksActuales: number) => clicksActuales + 2)
        }, 1000)

        timeoutMaquina.current = setTimeout(() => {
            if (intervaloMaquina.current) {
                clearInterval(intervaloMaquina.current)
                intervaloMaquina.current = null
            }

            timeoutMaquina.current = null
            maquinaActivaRef.current = false
            setMaquina(false)
            setObjetivoMaquina((objetivoActual: number) => objetivoActual + 50)
        }, 300000)
    }

    const manejarClickGalleta = () => {
        click(usuarioActual.id, 1)
        setclick((clicksActuales: number) => {
            const nuevosClicks = clicksActuales + 1

            if (nuevosClicks >= objetivoMaquina && !maquinaActivaRef.current) {
                activarMaquina()
            }

            return nuevosClicks
        })
    }

    useEffect(() => {
        return () => {
            if (intervaloMaquina.current) {
                clearInterval(intervaloMaquina.current)
                intervaloMaquina.current = null
            }

            if (timeoutMaquina.current) {
                clearTimeout(timeoutMaquina.current)
                timeoutMaquina.current = null
            }

            maquinaActivaRef.current = false
        }
    }, [])

    return (
        <div className="h-screen bg-(--bg-main) flex">
            <BarraLateral>
                <div>Menu {usuarioActual.rol}, hola: {usuarioActual.nombre}</div>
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
                <div>hola {usuarioActual.nombre}</div>
                <GalletaButton action={manejarClickGalleta} cantidad={1} />
                <div>{clicks}</div>
                <div>{maquina ? "Maquina activa, clicks cada 1 segundos" : "Maquina apagada"}</div>
            </div>
        </div>
    )
}

export default MenuTecnicos
