import { Routes, Route } from "react-router-dom"
import Login from "../../pages/login"
import Inicio from "../../pages/inicio"
import { UserProvider } from "../usuarios/userContext"

function Rutas() {
    return (
        <UserProvider>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/inicio" element={<Inicio />} />
            </Routes>
        </UserProvider>
    )
}

export default Rutas;
