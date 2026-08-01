from flask import *
import psycopg2
import psycopg2.extras


app = Flask(__name__)


def conectar():
    try:
        conexion = psycopg2.connect(
            host="localhost",
            port="5432",
            password="123456",
            database="Prueba_conocimientos",
            user="postgres"
        )
        return conexion
    except Exception as e:
        print("error en la conexion", e)
        return None

def categorias():
    with conectar() as conexion:
        with conexion.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cursor:
            cursor.execute("SELECT * FROM categorias")
            return cursor.fetchall()

@app.route("/")
def index():
    return render_template("index.html", categorias=categorias())

@app.route("/agregar_producto", methods=["POST"])
def agregar_producto():
    form = request.get_json() 
    id = form["id_producto"]
    nombre = form["nombre"].strip()
    precio = form["precio"]
    categoria = form["categoria"]
    if not id or not nombre or not precio or not categoria:
        return jsonify({"mensaje":"Ingrese todos los campos"})
    if not id.isnumeric() or not precio.isnumeric():
        return jsonify({"mensaje":"Datos incorrectos en los campos"})
    categorias_id = [c["id_categoria"] for c in categorias()]
    if int(categoria) not in categorias_id:
        return jsonify({"mensaje":"Categoria no valida"})
    productos_id = [p["id_producto"] for p in productos()]
    if int(id) in productos_id:
        return jsonify({"mensaje":"El producto ya existe"})
    
    
    if len(nombre) > 50:
        return jsonify({"mensaje":"El nombre del producto no puede superar los 50 caracteres"})
    if len(id)>6:
        return jsonify({"mensaje":"El id del producto no puede superar los 6 caracteres"})
    if int(precio)>1000000:
        return jsonify({"mensaje":"El produto es muy caro"})
    
    with conectar() as conexion:
        with conexion.cursor() as cursor:
            cursor.execute("INSERT INTO productos (id_producto, nombre_producto, precio, id_categoria) VALUES (%s, %s, %s, %s)",(id, nombre, precio, categoria))
            return jsonify({"mensaje": "Producto agregado"})

@app.route("/productos", methods=["GET"])
def productos():
    with conectar() as conexion:
        with conexion.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cursor:
            cursor.execute("SELECT p.*, c.nombre_categoria FROM public.productos p JOIN categorias c ON p.id_categoria = c.id_categoria ORDER BY id_producto ASC")
            return cursor.fetchall()


if __name__ == "__main__":
    app.run(debug=True)