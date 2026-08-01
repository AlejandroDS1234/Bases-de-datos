from flask import *
import psycopg2
import psycopg2.extras

app = Flask(__name__)

def conectar():
    conexion = psycopg2.connect(
        host="localhost",
        port="5432",
        user="postgres",
        password="123456",
        database="mi plataforma digital"
    )
    if conexion != None:
        return conexion
    return None

def obtener_productos():
    with conectar() as conexion:
        with conexion.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cursor:
            cursor.execute("SELECT * FROM productos")
            productos = cursor.fetchall()
    return productos

def añadir_al_carrito(producto, cantidad=1):
    with conectar() as conexion:
        with conexion.cursor() as cursor:
            comando = """
            INSERT INTO detalle_carrito (carrito_id, producto_id, cantidad)
            VALUES (%s, %s, %s)
            """
            cursor.execute(comando, (1, producto['id'], cantidad))
            conexion.commit()

@app.route("/carrito/añadir", methods=["POST"])
def añadir_carrito():
    form = request.get_json()
    id = form["id"]
    cantidad = form["cantidad"]
    añadir_al_carrito({"id": id}, cantidad)
    return jsonify({"mensaje": "Producto añadido al carrito"})


def productos_carrito():
    with conectar() as conexion:
        with conexion.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cursor:
            comando="""
                SELECT p.imagen, p.nombre, p.precio, d.cantidad, (p.precio * d.cantidad) AS subtotal
                FROM detalle_carrito d
                JOIN productos p ON d.producto_id = p.id
                WHERE d.carrito_id = 1;
            """
            cursor.execute(comando)
            productos = cursor.fetchall()
    return productos

@app.route('/pagar', methods=['POST'])
def pagar():
    telefono = request.form.get('telefono')
    documento = request.form.get('documento')
    if not telefono or not documento:
        return jsonify({"mensaje": "Complete todos los campos"})
    productos = productos_carrito()
    total = sum(item['subtotal'] for item in productos)
    return jsonify({"mensaje": f"Pago exitoso Total {total}"})

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/producto')
def producto():
    return render_template('producto.html', productos=obtener_productos())

@app.route('/carrito')
def carrito():
    return render_template('carrito.html', productos=productos_carrito())
    

if __name__ == '__main__':
    app.run(debug=True)