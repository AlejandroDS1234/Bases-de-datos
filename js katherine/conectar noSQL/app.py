from pymongo import MongoClient

try:
    client = MongoClient("localhost", 27017)
    db = client["prueba"]
    personas = list(db["probando conexion"].find())

    for persona in personas:
        print(persona)

except Exception as ex:
    print(f"Error durante la conexión: {ex}")

finally:
    client.close()
    print("Conexión finalizada.")

print(f"Total de personas que hay en la base de datos es: {len(personas)}")
