SELECT c.nombre, c.identificacion, th.nombre_tipo
FROM reservas r
JOIN clientes c
ON r.documento_cliente = c.identificacion
JOIN habitaciones h 
ON h.numero = r.numero_habitacion 
JOIN tipo_habitacion th
ON th.id_tipo = h.tipo