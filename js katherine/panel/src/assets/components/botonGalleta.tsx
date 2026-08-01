import galleta from "../imagenes/chocolate-chip-cookies-isolated-white-background-ai-generative-removebg-preview.png"
import { motion } from "framer-motion"

function GalletaButton({ action, alto = "h-20", cantidad }: { action: () => void, alto?: string, cantidad: number }) {   
    const variantsGaleltas = {
        normal: {
            scale: 1,
        },
        presionado: {
            scale: 0.9,
        },
        hover: {
            scale: 1.1,
        }
    }

    const VariantsTexto = {
        normal: {
            x: "-50%", y: "-50%",
            scale: 0.5,
            opacity: 0,
        },
        presionado: {
            scale: 1.2,
            opacity: 1,
            y: -20
        },
        hover: {
            opacity: 0
        }
    }

    return ( 
    <motion.button 
        onClick={action}
        variants={variantsGaleltas}
        animate="normal"
        whileTap="presionado"
        whileHover="hover"
        className={`aspect-square ${alto} relative hover:cursor-pointer`} >
            <motion.p 
            className="absolute top-1/2 left-1/2 text-white text-2xl font-bold"
            variants={VariantsTexto}
            >
                +{cantidad}
            </motion.p>
            <motion.img src={galleta} alt="galleta" className="h-full object-cover" />
    </motion.button>)
}

export default GalletaButton;