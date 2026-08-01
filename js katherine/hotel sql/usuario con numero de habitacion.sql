SELECT r.id_reserva, r.fecha, c.nombre, c.identificacion, r.numero_habitacion
FROM reservas r
JOIN clientes c
ON c.identificacion = r.documento_cliente