--
-- PostgreSQL database dump
--

\restrict DUOOgzjHbAlvXpzRTVVMdVktGDFd3REkKHel4EdXt2gv2rMhssThb7D7Prjl7AP

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

-- Started on 2026-03-20 12:15:36

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 222 (class 1259 OID 49260)
-- Name: carrito; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.carrito (
    id integer NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.carrito OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 49259)
-- Name: carrito_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.carrito_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.carrito_id_seq OWNER TO postgres;

--
-- TOC entry 4990 (class 0 OID 0)
-- Dependencies: 221
-- Name: carrito_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.carrito_id_seq OWNED BY public.carrito.id;


--
-- TOC entry 224 (class 1259 OID 49269)
-- Name: detalle_carrito; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.detalle_carrito (
    id integer NOT NULL,
    carrito_id integer,
    producto_id integer,
    cantidad integer DEFAULT 1
);


ALTER TABLE public.detalle_carrito OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 49268)
-- Name: detalle_carrito_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.detalle_carrito_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.detalle_carrito_id_seq OWNER TO postgres;

--
-- TOC entry 4991 (class 0 OID 0)
-- Dependencies: 223
-- Name: detalle_carrito_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.detalle_carrito_id_seq OWNED BY public.detalle_carrito.id;


--
-- TOC entry 220 (class 1259 OID 49250)
-- Name: productos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.productos (
    id integer NOT NULL,
    nombre character varying(100) NOT NULL,
    precio numeric(10,2) NOT NULL,
    imagen character varying,
    descripcion character varying
);


ALTER TABLE public.productos OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 49249)
-- Name: productos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.productos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.productos_id_seq OWNER TO postgres;

--
-- TOC entry 4992 (class 0 OID 0)
-- Dependencies: 219
-- Name: productos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.productos_id_seq OWNED BY public.productos.id;


--
-- TOC entry 4820 (class 2604 OID 49263)
-- Name: carrito id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.carrito ALTER COLUMN id SET DEFAULT nextval('public.carrito_id_seq'::regclass);


--
-- TOC entry 4822 (class 2604 OID 49272)
-- Name: detalle_carrito id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalle_carrito ALTER COLUMN id SET DEFAULT nextval('public.detalle_carrito_id_seq'::regclass);


--
-- TOC entry 4819 (class 2604 OID 49253)
-- Name: productos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productos ALTER COLUMN id SET DEFAULT nextval('public.productos_id_seq'::regclass);


--
-- TOC entry 4982 (class 0 OID 49260)
-- Dependencies: 222
-- Data for Name: carrito; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.carrito (id, fecha_creacion) FROM stdin;
1	2026-03-19 22:50:20.908453
\.


--
-- TOC entry 4984 (class 0 OID 49269)
-- Dependencies: 224
-- Data for Name: detalle_carrito; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.detalle_carrito (id, carrito_id, producto_id, cantidad) FROM stdin;
1	1	1	1
2	1	2	2
6	1	5	1
7	1	4	1
\.


--
-- TOC entry 4980 (class 0 OID 49250)
-- Dependencies: 220
-- Data for Name: productos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.productos (id, nombre, precio, imagen, descripcion) FROM stdin;
1	Laptop	2500.00	https://p2-ofp.static.pub//fes/cms/2024/07/17/109vq5fdalv01w5jsu6vh35ncnk5jn890135.png	Equipo personal móvil y compacto diseñado para realizar las mismas funciones que una computadora de escritorio, pero con la ventaja de la portabilidad
2	Mouse Gamer	120.00	https://i0.wp.com/boxyc.com.co/wp-content/uploads/2025/01/5.png	Dispositivo de entrada de alta precisión diseñado para videojuegos
3	Teclado Mecánico	300.00	https://www.apcomputadores.com/wp-content/uploads/3-54.jpg	Es un tipo de teclado de alta calidad donde cada tecla cuenta con un interruptor independiente
4	Monitor 24	900.00	https://res.cloudinary.com/cdnco/image/upload/b_white,c_pad,g_center,h_800,q_90/v1/omarberrio/imgs/sQXn6dCNSqxQCr6EzruXt8Rq.webp	Ofrece comúnmente una resolución Full HD (\n\n), paneles IPS para colores vibrantes y ángulos de visión amplios (178°), y tasas de refresco de 75Hz a 100Hz
5	Audífonos Bluetooth	250.00	https://www.steren.com.co/media/catalog/product/cache/bb0cad18a6adb5d17b0efd58f4201a2f/image/229539d37/audifonos-bluetooth-multipunto-con-active-noise-cancelling.jpg	permite conectar auriculares a teléfonos, tablets u ordenadores sin necesidad de cables
\.


--
-- TOC entry 4993 (class 0 OID 0)
-- Dependencies: 221
-- Name: carrito_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.carrito_id_seq', 1, true);


--
-- TOC entry 4994 (class 0 OID 0)
-- Dependencies: 223
-- Name: detalle_carrito_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.detalle_carrito_id_seq', 8, true);


--
-- TOC entry 4995 (class 0 OID 0)
-- Dependencies: 219
-- Name: productos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.productos_id_seq', 5, true);


--
-- TOC entry 4827 (class 2606 OID 49267)
-- Name: carrito carrito_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.carrito
    ADD CONSTRAINT carrito_pkey PRIMARY KEY (id);


--
-- TOC entry 4829 (class 2606 OID 49276)
-- Name: detalle_carrito detalle_carrito_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalle_carrito
    ADD CONSTRAINT detalle_carrito_pkey PRIMARY KEY (id);


--
-- TOC entry 4825 (class 2606 OID 49258)
-- Name: productos productos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT productos_pkey PRIMARY KEY (id);


--
-- TOC entry 4830 (class 2606 OID 49277)
-- Name: detalle_carrito detalle_carrito_carrito_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalle_carrito
    ADD CONSTRAINT detalle_carrito_carrito_id_fkey FOREIGN KEY (carrito_id) REFERENCES public.carrito(id);


--
-- TOC entry 4831 (class 2606 OID 49282)
-- Name: detalle_carrito detalle_carrito_producto_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalle_carrito
    ADD CONSTRAINT detalle_carrito_producto_id_fkey FOREIGN KEY (producto_id) REFERENCES public.productos(id);


-- Completed on 2026-03-20 12:15:37

--
-- PostgreSQL database dump complete
--

\unrestrict DUOOgzjHbAlvXpzRTVVMdVktGDFd3REkKHel4EdXt2gv2rMhssThb7D7Prjl7AP

