import { UserProvider } from "../usuarios/userContext"
import { Outlet } from "react-router-dom"

function RutasConSesion() {
    return (
        <UserProvider>
            <Outlet />
        </UserProvider>
    )
}


export default RutasConSesion

