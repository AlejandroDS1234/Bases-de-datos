SELECT c.nombre, c.identificacion, COUNT(s.id_servicio) AS "Servicios"
FROM reservas r
JOIN clientes c
ON r.documento_cliente = c.identificacion
JOIN reservas_servicios rs
ON rs.id_reserva = r.id_reserva
LEFT JOIN servicios s
ON rs.id_servicio = s.id_servicio
GROUP BY c.nombre, c.identificacion