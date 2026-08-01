--
-- PostgreSQL database dump
--

\restrict CW2vwcpCutWBvIFkZzGrOtJvYfwBp7OZRPOjtOdavULeTUuA57wE4HMslscwxn6

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

-- Started on 2026-03-25 16:42:06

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
-- TOC entry 220 (class 1259 OID 57452)
-- Name: categorias; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.categorias (
    id_categoria integer NOT NULL,
    nombre_categoria text NOT NULL
);


ALTER TABLE public.categorias OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 57441)
-- Name: productos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.productos (
    id_producto integer NOT NULL,
    nombre_producto text NOT NULL,
    precio integer NOT NULL,
    id_categoria integer CONSTRAINT productos_categoria_not_null NOT NULL
);


ALTER TABLE public.productos OWNER TO postgres;

--
-- TOC entry 4965 (class 0 OID 57452)
-- Dependencies: 220
-- Data for Name: categorias; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.categorias (id_categoria, nombre_categoria) FROM stdin;
1	Tecnologia
2	Hogar
3	Ropa
\.


--
-- TOC entry 4964 (class 0 OID 57441)
-- Dependencies: 219
-- Data for Name: productos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.productos (id_producto, nombre_producto, precio, id_categoria) FROM stdin;
1	celular	1000000	1
2	lavadora	5000000	2
3	licuadora	3000000	2
5	carro	10000000	1
\.


--
-- TOC entry 4815 (class 2606 OID 57460)
-- Name: categorias categorias_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categorias
    ADD CONSTRAINT categorias_pkey PRIMARY KEY (id_categoria);


--
-- TOC entry 4813 (class 2606 OID 57451)
-- Name: productos productos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT productos_pkey PRIMARY KEY (id_producto);


--
-- TOC entry 4816 (class 2606 OID 57461)
-- Name: productos id_categoria; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT id_categoria FOREIGN KEY (id_categoria) REFERENCES public.categorias(id_categoria) NOT VALID;


-- Completed on 2026-03-25 16:42:07

--
-- PostgreSQL database dump complete
--

\unrestrict CW2vwcpCutWBvIFkZzGrOtJvYfwBp7OZRPOjtOdavULeTUuA57wE4HMslscwxn6

