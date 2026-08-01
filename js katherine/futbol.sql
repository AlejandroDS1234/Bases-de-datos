--
-- PostgreSQL database dump
--

\restrict 0fLJDn1i3N1tqJ5lpl7y8Riz88eY4QaiLNOyM5F4t7nwcaNj4hKcmZ8gfCz6kfE

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

-- Started on 2026-04-29 12:26:17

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
-- TOC entry 223 (class 1259 OID 65722)
-- Name: campeonatos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.campeonatos (
    id_campeonato integer NOT NULL,
    nombre_campeonato text NOT NULL,
    id_tipo_campeonato integer NOT NULL
);


ALTER TABLE public.campeonatos OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 65668)
-- Name: equipos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.equipos (
    id_equipo integer NOT NULL,
    nombre_equipo text NOT NULL,
    id_pais integer NOT NULL
);


ALTER TABLE public.equipos OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 65683)
-- Name: jugadores; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.jugadores (
    id_jugador integer NOT NULL,
    nombre_jugador text NOT NULL,
    apellido_jugador text NOT NULL,
    fecha_nacimiento_jugador date NOT NULL,
    id_pais integer NOT NULL,
    id_posicion integer NOT NULL,
    numero_jugador integer NOT NULL,
    id_equipo integer NOT NULL
);


ALTER TABLE public.jugadores OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 65659)
-- Name: paises; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.paises (
    id_pais integer NOT NULL,
    nombre_pais text NOT NULL
);


ALTER TABLE public.paises OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 65773)
-- Name: partidos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.partidos (
    id_partido integer NOT NULL,
    id_campeonato integer NOT NULL,
    fecha_partido date NOT NULL,
    id_equipo_local integer NOT NULL,
    id_equipo_visitante integer NOT NULL,
    goles_equipo_local integer DEFAULT 0 NOT NULL,
    goles_equipo_visitante integer DEFAULT 0 NOT NULL
);


ALTER TABLE public.partidos OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 65700)
-- Name: posiciones; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.posiciones (
    id_posicion integer NOT NULL,
    nombre_posicion text NOT NULL
);


ALTER TABLE public.posiciones OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 65731)
-- Name: tipos_campeonatos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tipos_campeonatos (
    id_tipo_campeonato integer NOT NULL,
    nombre_tipo_campeonato text NOT NULL
);


ALTER TABLE public.tipos_campeonatos OWNER TO postgres;

--
-- TOC entry 5007 (class 0 OID 65722)
-- Dependencies: 223
-- Data for Name: campeonatos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.campeonatos (id_campeonato, nombre_campeonato, id_tipo_campeonato) FROM stdin;
\.


--
-- TOC entry 5004 (class 0 OID 65668)
-- Dependencies: 220
-- Data for Name: equipos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.equipos (id_equipo, nombre_equipo, id_pais) FROM stdin;
\.


--
-- TOC entry 5005 (class 0 OID 65683)
-- Dependencies: 221
-- Data for Name: jugadores; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.jugadores (id_jugador, nombre_jugador, apellido_jugador, fecha_nacimiento_jugador, id_pais, id_posicion, numero_jugador, id_equipo) FROM stdin;
\.


--
-- TOC entry 5003 (class 0 OID 65659)
-- Dependencies: 219
-- Data for Name: paises; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.paises (id_pais, nombre_pais) FROM stdin;
\.


--
-- TOC entry 5009 (class 0 OID 65773)
-- Dependencies: 225
-- Data for Name: partidos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.partidos (id_partido, id_campeonato, fecha_partido, id_equipo_local, id_equipo_visitante, goles_equipo_local, goles_equipo_visitante) FROM stdin;
\.


--
-- TOC entry 5006 (class 0 OID 65700)
-- Dependencies: 222
-- Data for Name: posiciones; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.posiciones (id_posicion, nombre_posicion) FROM stdin;
\.


--
-- TOC entry 5008 (class 0 OID 65731)
-- Dependencies: 224
-- Data for Name: tipos_campeonatos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tipos_campeonatos (id_tipo_campeonato, nombre_tipo_campeonato) FROM stdin;
\.


--
-- TOC entry 4843 (class 2606 OID 65730)
-- Name: campeonatos campeonatos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.campeonatos
    ADD CONSTRAINT campeonatos_pkey PRIMARY KEY (id_campeonato);


--
-- TOC entry 4837 (class 2606 OID 65677)
-- Name: equipos equipos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.equipos
    ADD CONSTRAINT equipos_pkey PRIMARY KEY (id_equipo);


--
-- TOC entry 4839 (class 2606 OID 65694)
-- Name: jugadores jugadores_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.jugadores
    ADD CONSTRAINT jugadores_pkey PRIMARY KEY (id_jugador);


--
-- TOC entry 4835 (class 2606 OID 65667)
-- Name: paises paises_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.paises
    ADD CONSTRAINT paises_pkey PRIMARY KEY (id_pais);


--
-- TOC entry 4847 (class 2606 OID 65786)
-- Name: partidos partidos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.partidos
    ADD CONSTRAINT partidos_pkey PRIMARY KEY (id_partido);


--
-- TOC entry 4841 (class 2606 OID 65708)
-- Name: posiciones posiciones_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.posiciones
    ADD CONSTRAINT posiciones_pkey PRIMARY KEY (id_posicion);


--
-- TOC entry 4845 (class 2606 OID 65739)
-- Name: tipos_campeonatos tipos_campeonatos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipos_campeonatos
    ADD CONSTRAINT tipos_campeonatos_pkey PRIMARY KEY (id_tipo_campeonato);


--
-- TOC entry 4853 (class 2606 OID 65797)
-- Name: partidos id_campeonato; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.partidos
    ADD CONSTRAINT id_campeonato FOREIGN KEY (id_campeonato) REFERENCES public.campeonatos(id_campeonato);


--
-- TOC entry 4849 (class 2606 OID 65717)
-- Name: jugadores id_equipo; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.jugadores
    ADD CONSTRAINT id_equipo FOREIGN KEY (id_equipo) REFERENCES public.equipos(id_equipo) NOT VALID;


--
-- TOC entry 4854 (class 2606 OID 65787)
-- Name: partidos id_equipo_local; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.partidos
    ADD CONSTRAINT id_equipo_local FOREIGN KEY (id_equipo_local) REFERENCES public.equipos(id_equipo);


--
-- TOC entry 4855 (class 2606 OID 65792)
-- Name: partidos id_equipo_visitante; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.partidos
    ADD CONSTRAINT id_equipo_visitante FOREIGN KEY (id_equipo_visitante) REFERENCES public.equipos(id_equipo);


--
-- TOC entry 4848 (class 2606 OID 65678)
-- Name: equipos id_pais; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.equipos
    ADD CONSTRAINT id_pais FOREIGN KEY (id_pais) REFERENCES public.paises(id_pais);


--
-- TOC entry 4850 (class 2606 OID 65695)
-- Name: jugadores id_pais; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.jugadores
    ADD CONSTRAINT id_pais FOREIGN KEY (id_pais) REFERENCES public.paises(id_pais);


--
-- TOC entry 4851 (class 2606 OID 65712)
-- Name: jugadores id_posicion; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.jugadores
    ADD CONSTRAINT id_posicion FOREIGN KEY (id_posicion) REFERENCES public.posiciones(id_posicion) NOT VALID;


--
-- TOC entry 4852 (class 2606 OID 65741)
-- Name: campeonatos id_tipo_campeonato; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.campeonatos
    ADD CONSTRAINT id_tipo_campeonato FOREIGN KEY (id_tipo_campeonato) REFERENCES public.tipos_campeonatos(id_tipo_campeonato) NOT VALID;


-- Completed on 2026-04-29 12:26:18

--
-- PostgreSQL database dump complete
--

\unrestrict 0fLJDn1i3N1tqJ5lpl7y8Riz88eY4QaiLNOyM5F4t7nwcaNj4hKcmZ8gfCz6kfE

