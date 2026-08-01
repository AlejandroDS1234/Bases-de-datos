SELECT nombre ||' '||apellido||' '||identificacion AS "nombre y documento" FROM public.clientes
ORDER BY identificacion ASC 