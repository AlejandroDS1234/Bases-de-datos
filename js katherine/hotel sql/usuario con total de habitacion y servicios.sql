SELECT c.nombre, c.identificacion, SUM(COALESCE(s.precio_servicio,0)+th.precio) AS "Total"
FROM reservas r
JOIN clientes c
ON r.documento_cliente = c.identificacion
JOIN reservas_servicios rs
ON rs.id_reserva = r.id_reserva
LEFT JOIN servicios s
ON rs.id_servicio = s.id_servicio
JOIN habitaciones h
ON h.numero = r.numero_habitacion
JOIN tipo_habitacion th
ON th.id_tipo = h.tipo
GROUP BY c.nombre, c.identificacion
ORDER BY SUM(COALESCE(s.precio_servicio,0)+th.precio) ASC