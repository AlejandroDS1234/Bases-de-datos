import { useState } from 'react' //Importar estado
import './App.css' //conectar css(se puede hacer normal)

const personas = [
  { nombre: 'pepito', img: 'https://randomuser.me/api/portraits/men/1.jpg' },
  { nombre: 'juanito', img: 'https://randomuser.me/api/portraits/men/2.jpg' },
  { nombre: 'maria', img: 'https://randomuser.me/api/portraits/women/1.jpg' },
  { nombre: 'luisa', img: 'https://randomuser.me/api/portraits/women/2.jpg' },
  { nombre: 'pedro', img: 'https://randomuser.me/api/portraits/men/3.jpg' },
  { nombre: 'ana', img: 'https://randomuser.me/api/portraits/women/3.jpg' },
  { nombre: 'luis', img: 'https://randomuser.me/api/portraits/men/4.jpg' },
  { nombre: 'laura', img: 'https://randomuser.me/api/portraits/women/4.jpg' },
  { nombre: 'carlos', img: 'https://randomuser.me/api/portraits/men/5.jpg' },
  { nombre: 'rosa', img: 'https://randomuser.me/api/portraits/women/5.jpg' },
  { nombre: 'jose', img: 'https://randomuser.me/api/portraits/men/6.jpg' },
  { nombre: 'marta', img: 'https://randomuser.me/api/portraits/women/6.jpg' },
  { nombre: 'oscar', img: 'https://randomuser.me/api/portraits/men/7.jpg' },
  { nombre: 'sofia', img: 'https://randomuser.me/api/portraits/women/7.jpg' },
  { nombre: 'david', img: 'https://randomuser.me/api/portraits/men/8.jpg' },
  { nombre: 'isabel', img: 'https://randomuser.me/api/portraits/women/8.jpg' },
  { nombre: 'manuel', img: 'https://randomuser.me/api/portraits/men/9.jpg' },
  { nombre: 'carla', img: 'https://randomuser.me/api/portraits/women/9.jpg' },
  { nombre: 'juan', img: 'https://randomuser.me/api/portraits/men/10.jpg' },
  { nombre: 'maria', img: 'https://randomuser.me/api/portraits/women/10.jpg' }
]

function CardPersona({ nombre, img }: { nombre: string; img: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 border rounded-2xl overflow-hidden">
      <h1>{nombre}</h1>
      <img
        src={img}
        alt={nombre}
      />
    </div>
  )
}

function Contador() {
  const [counter, setCounter] = useState(0)
  if (counter === 20) {
    return <p>No mas</p>
  }
  return (
    <div className="flex flex-col items-center min-w-175 gap-6">
      <button
        className="bg-blue-500 hover:bg-blue-700 p-4 rounded-lg text-white "
        onClick={() => setCounter(counter + 1)}
      >
        Has presionado: {counter}
      </button>
      <div className="flex justify-start gap-8 w-100">
        <CardPersona nombre={personas[counter].nombre} img={personas[counter].img} />
        {counter + 1 < personas.length && (
          <CardPersona nombre={personas[counter + 1].nombre} img={personas[counter + 1].img} />
        )}
        {counter + 2 < personas.length && (
          <CardPersona nombre={personas[counter + 2].nombre} img={personas[counter + 2].img} />
        )}
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-amber-200">
      <Contador />
    </div>
  )
}

export default App
