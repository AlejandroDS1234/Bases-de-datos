import { useUser } from "../assets/usuarios/userContext"
import MenuJugadores from "./menuJugadores"
import MenuAdmin from "./menuAdmin"
import MenuTecnicos from "./menuTecnicos"

const menus = {
    admin: <MenuAdmin />,
    clicker: <MenuJugadores />,
    tecnico: <MenuTecnicos />
}

function Inicio() {
    const { user } = useUser()
    if (!user) {
        return <div>Sin sesion iniciada</div>
    }
    return <>{menus[user.rol]}</>
}

export default Inicio;
