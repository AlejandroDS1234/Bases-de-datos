from flask import Flask, render_template, request, jsonify
from pymongo import MongoClient

app = Flask(__name__)

client = MongoClient("mongodb://localhost:27017/")
db = client["consultas"]
coleccion = db["aprendices"]


@app.route("/filtrar", methods=["POST"])
def tabla():
    data = request.get_json()
    """{nombre: "pepe" | "",
        ficha: 123 | none,
        ciudad: "medellin" | "",
        orden: "asc" | "desc" | ""}"""
    filtro = {}
    if data.get("nombre"):
        filtro["nombre"] = {"$regex": data["nombre"], "$options": "i"}
    if data.get("ficha") is not None:
        filtro["ficha"] = int(data["ficha"])
    if data.get("ciudad"):
        filtro["ciudad"] = {"$regex": data["ciudad"], "$options": "i"}
    orden = {"asc": 1, "desc": -1}
    print(filtro)
    total_aprendices = coleccion.count_documents(filtro)

    filtro_promedio = []
    if filtro:
        filtro_promedio.append({"$match": filtro})
    filtro_promedio.append({"$group": {"_id": None, "promedio": {"$avg": "$promedio"}}})
    promedio = coleccion.aggregate(filtro_promedio)
    promedio_nota = list(promedio)
    if not promedio_nota:
        promedio_nota = [{"promedio": 0}]

    if data.get("orden"):
        datos = coleccion.find(filtro, {"_id": 0}).sort(
            "promedio", orden[data["orden"]]
        )
    else:
        datos = coleccion.find(filtro, {"_id": 0})

    filtro2 = filtro.copy()
    filtro2["estado"] = "Activo"
    activo = coleccion.count_documents(filtro2)
    filtro2["estado"] = "En seguimiento"
    seguimiento = coleccion.count_documents(filtro2)
    filtro2["estado"] = "Retirado"
    retirado = coleccion.count_documents(filtro2)
    return jsonify(
        {
            "total_aprendices": total_aprendices,
            "promedio_nota": round(
                list(promedio_nota)[0]["promedio"] if promedio_nota else 0, 2
            ),
            "datos": list(datos),
            "cantidad_tipos_aprendices": {
                "activos": activo,
                "seguimiento": seguimiento,
                "retirados": retirado,
            },
        }
    )


@app.route("/")
def index():
    ciudades = list(coleccion.distinct("ciudad"))
    fichas = list(coleccion.distinct("ficha"))
    return render_template("index.html", ciudades=ciudades, fichas=fichas)


if __name__ == "__main__":
    app.run(debug=True, port=4985)
