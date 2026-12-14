from sqlmodel import SQLModel, Session, select

from db import engine
from models import (
    Usuarios,
    Areas,
    Perfiles,
    Formaciones,
    Idiomas,
    Lineas,
    Competencias,
    Producciones,
    Historial,
    Auditorias,
)
from usuarios import cifrar_clave, fecha_actual

CLAVE = "Clave1234"

FECHA_AREAS = "2026-11-01 08:30"

AREAS = [
    "Inteligencia Artificial",
    "Ciencia de Datos",
    "Machine Learning",
    "Ciberseguridad",
    "Computación en la Nube",
    "Ingeniería de Software",
    "Educación",
]

PERSONAL = [
    {
        "correo": "admin@uide.edu.ec",
        "rol": "Administrador",
        "nombres": "Carlos",
        "apellidos": "Mendoza",
        "cargo": "Administrador del sistema",
        "tipo": "Docente",
        "institucion": "UIDE",
        "ciudad": "Quito",
        "pais": "Ecuador",
        "registro": "2026-11-01 08:00",
    },
    {
        "correo": "validador@uide.edu.ec",
        "rol": "Validador",
        "nombres": "Ana",
        "apellidos": "Torres",
        "cargo": "Validadora académica",
        "tipo": "Docente",
        "institucion": "UIDE",
        "ciudad": "Quito",
        "pais": "Ecuador",
        "registro": "2026-11-01 09:00",
    },
]

ACADEMICOS = [
    {
        "correo": "maria.cevallos@correo.com",
        "nombres": "María",
        "apellidos": "Cevallos",
        "cargo": "Docente investigadora",
        "tipo": "Docente",
        "institucion": "UIDE",
        "ciudad": "Quito",
        "pais": "Ecuador",
        "area": "Inteligencia Artificial",
        "subareas": "Procesamiento de lenguaje natural, Visión por computadora",
        "palabras_clave": "redes neuronales, NLP, aprendizaje profundo",
        "biografia": "Docente e investigadora en la UIDE. Trabajo con modelos de lenguaje aplicados al español y a lenguas andinas.",
        "orcid": "0000-0002-4815-1623",
        "scholar": "mCevallos01",
        "scopus": "57210000101",
        "enlace": "Maria-Cevallos",
        "formaciones": [
            {"titulo": "Doctorado en Inteligencia Artificial", "nivel": "Doctorado", "universidad": "Universidad Politécnica de Madrid", "pais": "España", "anio": 2019, "area": "Inteligencia Artificial"},
            {"titulo": "Ingeniería en Sistemas", "nivel": "Licenciatura", "universidad": "Escuela Politécnica Nacional", "pais": "Ecuador", "anio": 2012, "area": "Computación"},
        ],
        "idiomas": [
            {"idioma": "Español", "lectura": "Nativo", "escritura": "Nativo", "conversacion": "Nativo"},
            {"idioma": "Inglés", "lectura": "Avanzado", "escritura": "Avanzado", "conversacion": "Avanzado"},
            {"idioma": "Kichwa", "lectura": "Básico", "escritura": "Básico", "conversacion": "Intermedio"},
        ],
        "lineas": ["Procesamiento de lenguaje natural", "IA para lenguas indígenas"],
        "competencias": ["Python", "PyTorch"],
        "producciones": [
            {"tipo": "Artículo científico", "titulo": "Modelos de lenguaje para el kichwa", "anio": 2024, "detalle": "Revista Latinoamericana de Computación"},
            {"tipo": "Proyecto de investigación", "titulo": "Traductor automático español-kichwa", "anio": 2025, "detalle": "Financiado por la UIDE"},
            {"tipo": "Dirección de tesis", "titulo": "Clasificación de noticias falsas con BERT", "anio": 2023, "detalle": "Maestría en Ciencia de Datos"},
        ],
        "estado": "Aprobado",
        "registro": "2026-11-03 08:30",
        "enviado": "2026-11-04 10:15",
        "revisado": "2026-11-06 09:40",
        "comentario": "Perfil completo y bien documentado.",
    },
    {
        "correo": "andres.villacis@correo.com",
        "nombres": "Andrés",
        "apellidos": "Villacís",
        "cargo": "Investigador",
        "tipo": "Investigador",
        "institucion": "Universidad de Cuenca",
        "ciudad": "Cuenca",
        "pais": "Ecuador",
        "area": "Ciencia de Datos",
        "subareas": "Estadística aplicada, Visualización de datos",
        "palabras_clave": "análisis de datos, salud pública, series de tiempo",
        "biografia": "Investigador en la Universidad de Cuenca. Uso datos abiertos para estudiar problemas de salud pública en el austro ecuatoriano.",
        "orcid": "0000-0001-7392-5508",
        "scholar": "aVillacis02",
        "scopus": "57210000102",
        "enlace": "Andres-Villacis",
        "formaciones": [
            {"titulo": "Doctorado en Estadística", "nivel": "Doctorado", "universidad": "Universidad de Chile", "pais": "Chile", "anio": 2018, "area": "Estadística"},
        ],
        "idiomas": [
            {"idioma": "Español", "lectura": "Nativo", "escritura": "Nativo", "conversacion": "Nativo"},
            {"idioma": "Inglés", "lectura": "Avanzado", "escritura": "Intermedio", "conversacion": "Intermedio"},
        ],
        "lineas": ["Ciencia de datos para la salud"],
        "competencias": ["R", "SQL"],
        "producciones": [
            {"tipo": "Artículo científico", "titulo": "Predicción de casos de dengue con series de tiempo", "anio": 2023, "detalle": "Revista de Salud Pública"},
            {"tipo": "Libro", "titulo": "Introducción a la ciencia de datos con R", "anio": 2025, "detalle": "Editorial Universidad de Cuenca"},
        ],
        "estado": "Aprobado",
        "registro": "2026-11-03 14:20",
        "enviado": "2026-11-05 16:05",
        "revisado": "2026-11-07 11:30",
        "comentario": "Información verificada. Felicitaciones.",
    },
    {
        "correo": "carolina.ruiz@correo.com",
        "nombres": "Carolina",
        "apellidos": "Ruiz",
        "cargo": "Docente de posgrado",
        "tipo": "Docente",
        "institucion": "UFPSO",
        "ciudad": "Ocaña",
        "pais": "Colombia",
        "area": "Ciberseguridad",
        "subareas": "Seguridad en redes, Hacking ético",
        "palabras_clave": "pentesting, criptografía, seguridad web",
        "biografia": "Docente de posgrado en la UFPSO. Enseño seguridad informática y acompaño a empresas locales en auditorías de sus sistemas.",
        "orcid": "0000-0003-1158-7746",
        "scholar": "cRuiz03",
        "scopus": "57210000103",
        "enlace": "Carolina-Ruiz",
        "formaciones": [
            {"titulo": "Maestría en Seguridad Informática", "nivel": "Maestría", "universidad": "Universidad de los Andes", "pais": "Colombia", "anio": 2017, "area": "Ciberseguridad"},
            {"titulo": "Ingeniería de Sistemas", "nivel": "Licenciatura", "universidad": "UFPSO", "pais": "Colombia", "anio": 2013, "area": "Computación"},
        ],
        "idiomas": [
            {"idioma": "Español", "lectura": "Nativo", "escritura": "Nativo", "conversacion": "Nativo"},
            {"idioma": "Inglés", "lectura": "Avanzado", "escritura": "Intermedio", "conversacion": "Intermedio"},
        ],
        "lineas": ["Seguridad en aplicaciones web", "Criptografía aplicada"],
        "competencias": ["Kali Linux", "Análisis de vulnerabilidades"],
        "producciones": [
            {"tipo": "Artículo científico", "titulo": "Vulnerabilidades comunes en portales universitarios", "anio": 2024, "detalle": "Revista Ingenio"},
            {"tipo": "Capítulo de libro", "titulo": "Buenas prácticas de seguridad para pymes", "anio": 2022, "detalle": "Libro Tecnología y Región"},
        ],
        "estado": "Aprobado",
        "registro": "2026-11-06 09:10",
        "enviado": "2026-11-08 18:45",
        "revisado": "2026-11-11 10:20",
        "comentario": "Formación y producción verificadas.",
    },
    {
        "correo": "diego.salazar@correo.com",
        "nombres": "Diego",
        "apellidos": "Salazar",
        "cargo": "Graduado",
        "tipo": "Graduado",
        "institucion": "UIDE",
        "ciudad": "Quito",
        "pais": "Ecuador",
        "area": "Machine Learning",
        "subareas": "Aprendizaje supervisado, Sistemas de recomendación",
        "palabras_clave": "scikit-learn, recomendación, clasificación",
        "biografia": "Me gradué en la UIDE y ahora trabajo como analista de datos. Me interesa aplicar machine learning en el comercio electrónico.",
        "orcid": "0000-0002-6610-3345",
        "scholar": "dSalazar04",
        "scopus": "57210000104",
        "enlace": "Diego-Salazar",
        "formaciones": [
            {"titulo": "Ingeniería en Ciencias de la Computación", "nivel": "Licenciatura", "universidad": "UIDE", "pais": "Ecuador", "anio": 2024, "area": "Computación"},
        ],
        "idiomas": [
            {"idioma": "Español", "lectura": "Nativo", "escritura": "Nativo", "conversacion": "Nativo"},
            {"idioma": "Inglés", "lectura": "Intermedio", "escritura": "Intermedio", "conversacion": "Básico"},
        ],
        "lineas": ["Sistemas de recomendación"],
        "competencias": ["Python"],
        "producciones": [
            {"tipo": "Proyecto de investigación", "titulo": "Recomendador de productos para tiendas locales", "anio": 2024, "detalle": "Proyecto de titulación"},
        ],
        "estado": "Aprobado",
        "registro": "2026-11-10 13:00",
        "enviado": "2026-11-12 20:30",
        "revisado": "2026-11-14 09:05",
        "comentario": "Aprobado. Te sugerimos agregar más producciones.",
    },
    {
        "correo": "valentina.mora@correo.com",
        "nombres": "Valentina",
        "apellidos": "Mora",
        "cargo": "Estudiante de maestría",
        "tipo": "Estudiante",
        "institucion": "Universidad de Chile",
        "ciudad": "Santiago",
        "pais": "Chile",
        "area": "Computación en la Nube",
        "subareas": "Arquitecturas serverless, Contenedores",
        "palabras_clave": "AWS, Kubernetes, microservicios",
        "biografia": "Estudio la maestría en la Universidad de Chile. Mi tesis compara costos de arquitecturas serverless para startups.",
        "orcid": "0000-0001-9024-7781",
        "scholar": "vMora05",
        "scopus": "57210000105",
        "enlace": "Valentina-Mora",
        "formaciones": [
            {"titulo": "Ingeniería Civil en Computación", "nivel": "Licenciatura", "universidad": "Universidad de Santiago de Chile", "pais": "Chile", "anio": 2023, "area": "Computación"},
        ],
        "idiomas": [
            {"idioma": "Español", "lectura": "Nativo", "escritura": "Nativo", "conversacion": "Nativo"},
            {"idioma": "Inglés", "lectura": "Avanzado", "escritura": "Avanzado", "conversacion": "Intermedio"},
            {"idioma": "Portugués", "lectura": "Intermedio", "escritura": "Básico", "conversacion": "Básico"},
        ],
        "lineas": ["Computación serverless"],
        "competencias": ["AWS", "Docker"],
        "producciones": [
            {"tipo": "Artículo científico", "titulo": "Costos de funciones serverless en startups chilenas", "anio": 2026, "detalle": "Congreso Chileno de Computación"},
        ],
        "estado": "Pendiente",
        "registro": "2026-11-25 19:00",
        "enviado": "2026-12-03 21:10",
        "revisado": "",
        "comentario": "",
    },
    {
        "correo": "luis.herrera@correo.com",
        "nombres": "Luis",
        "apellidos": "Herrera",
        "cargo": "Docente titular",
        "tipo": "Docente",
        "institucion": "UIDE",
        "ciudad": "Quito",
        "pais": "Ecuador",
        "area": "Ingeniería de Software",
        "subareas": "Metodologías ágiles, Calidad de software",
        "palabras_clave": "Scrum, pruebas automatizadas, DevOps",
        "biografia": "Docente titular en la UIDE con más de diez años en la industria del software. Enseño metodologías ágiles y pruebas.",
        "orcid": "0000-0002-3301-9912",
        "scholar": "lHerrera06",
        "scopus": "57210000106",
        "enlace": "Luis-Herrera",
        "formaciones": [
            {"titulo": "Maestría en Ingeniería de Software", "nivel": "Maestría", "universidad": "Universidad de las Fuerzas Armadas ESPE", "pais": "Ecuador", "anio": 2015, "area": "Ingeniería de Software"},
        ],
        "idiomas": [
            {"idioma": "Español", "lectura": "Nativo", "escritura": "Nativo", "conversacion": "Nativo"},
            {"idioma": "Inglés", "lectura": "Avanzado", "escritura": "Intermedio", "conversacion": "Avanzado"},
        ],
        "lineas": ["Calidad de software", "Enseñanza de metodologías ágiles"],
        "competencias": ["Scrum", "Java"],
        "producciones": [
            {"tipo": "Libro", "titulo": "Scrum en el aula", "anio": 2021, "detalle": "Editorial UIDE"},
            {"tipo": "Artículo científico", "titulo": "Pruebas automatizadas en proyectos estudiantiles", "anio": 2023, "detalle": "Revista Enfoque UTE"},
        ],
        "estado": "Aprobado",
        "registro": "2026-11-12 08:00",
        "enviado": "2026-11-13 12:10",
        "revisado": "2026-11-15 15:50",
        "comentario": "Perfil aprobado.",
    },
    {
        "correo": "paula.andrade@correo.com",
        "nombres": "Paula",
        "apellidos": "Andrade",
        "cargo": "Graduada",
        "tipo": "Graduado",
        "institucion": "Pontificia Universidad Católica del Perú",
        "ciudad": "Lima",
        "pais": "Perú",
        "area": "Educación",
        "subareas": "Tecnología educativa, Educación virtual",
        "palabras_clave": "aprendizaje en línea, gamificación, docentes",
        "biografia": "Graduada de la PUCP. Diseño cursos virtuales y capacito a docentes en el uso de herramientas digitales.",
        "orcid": "0000-0003-5520-4467",
        "scholar": "pAndrade07",
        "scopus": "57210000107",
        "enlace": "Paula-Andrade",
        "formaciones": [
            {"titulo": "Especialización en Tecnología Educativa", "nivel": "Especialización", "universidad": "Pontificia Universidad Católica del Perú", "pais": "Perú", "anio": 2022, "area": "Educación"},
            {"titulo": "Licenciatura en Educación", "nivel": "Licenciatura", "universidad": "Universidad Nacional Mayor de San Marcos", "pais": "Perú", "anio": 2019, "area": "Educación"},
        ],
        "idiomas": [
            {"idioma": "Español", "lectura": "Nativo", "escritura": "Nativo", "conversacion": "Nativo"},
        ],
        "lineas": ["Gamificación en el aula"],
        "competencias": ["Moodle", "Diseño instruccional"],
        "producciones": [
            {"tipo": "Capítulo de libro", "titulo": "Juegos digitales para enseñar matemáticas", "anio": 2023, "detalle": "Libro Educación y Tecnología"},
        ],
        "estado": "Aprobado",
        "registro": "2026-11-18 10:40",
        "enviado": "2026-11-20 11:55",
        "revisado": "2026-11-24 16:30",
        "comentario": "Perfil aprobado. Bienvenida al directorio.",
    },
    {
        "correo": "jorge.castillo@correo.com",
        "nombres": "Jorge",
        "apellidos": "Castillo",
        "cargo": "Docente",
        "tipo": "Docente",
        "institucion": "UNAM",
        "ciudad": "Ciudad de México",
        "pais": "México",
        "area": "Inteligencia Artificial",
        "subareas": "Robótica, Aprendizaje por refuerzo",
        "palabras_clave": "robots móviles, refuerzo, visión artificial",
        "biografia": "Docente en la UNAM. Investigo cómo los robots móviles pueden aprender a moverse en espacios desconocidos.",
        "orcid": "0000-0001-2287-6630",
        "scholar": "jCastillo08",
        "scopus": "57210000108",
        "enlace": "Jorge-Castillo",
        "formaciones": [
            {"titulo": "Posdoctorado en Robótica", "nivel": "Posdoctorado", "universidad": "Instituto Tecnológico de Massachusetts", "pais": "Estados Unidos", "anio": 2016, "area": "Robótica"},
            {"titulo": "Doctorado en Ciencias de la Computación", "nivel": "Doctorado", "universidad": "UNAM", "pais": "México", "anio": 2014, "area": "Computación"},
        ],
        "idiomas": [
            {"idioma": "Español", "lectura": "Nativo", "escritura": "Nativo", "conversacion": "Nativo"},
            {"idioma": "Inglés", "lectura": "Avanzado", "escritura": "Avanzado", "conversacion": "Avanzado"},
            {"idioma": "Francés", "lectura": "Intermedio", "escritura": "Básico", "conversacion": "Básico"},
        ],
        "lineas": ["Aprendizaje por refuerzo en robótica"],
        "competencias": ["ROS", "C++"],
        "producciones": [
            {"tipo": "Artículo científico", "titulo": "Navegación de robots con aprendizaje por refuerzo", "anio": 2022, "detalle": "Revista Mexicana de Robótica"},
            {"tipo": "Patente", "titulo": "Sistema de navegación para robots de almacén", "anio": 2024, "detalle": "IMPI México"},
            {"tipo": "Dirección de tesis", "titulo": "Robots que aprenden a esquivar obstáculos", "anio": 2025, "detalle": "Doctorado en Computación"},
        ],
        "estado": "Aprobado",
        "registro": "2026-11-14 17:25",
        "enviado": "2026-11-17 09:30",
        "revisado": "2026-11-19 14:15",
        "comentario": "Trayectoria verificada.",
    },
    {
        "correo": "ricardo.vera@correo.com",
        "nombres": "Ricardo",
        "apellidos": "Vera",
        "cargo": "Docente",
        "tipo": "Docente",
        "institucion": "Universidad Nacional de Colombia",
        "ciudad": "Bogotá",
        "pais": "Colombia",
        "area": "Ciencia de Datos",
        "subareas": "Big data, Minería de datos",
        "palabras_clave": "Spark, datos abiertos, agricultura",
        "biografia": "Docente en la Universidad Nacional de Colombia. Analizo datos del sector agrícola para apoyar a pequeños productores.",
        "orcid": "0000-0002-8843-1209",
        "scholar": "rVera09",
        "scopus": "57210000109",
        "enlace": "Ricardo-Vera",
        "formaciones": [
            {"titulo": "Doctorado en Ingeniería", "nivel": "Doctorado", "universidad": "Universidad Nacional de Colombia", "pais": "Colombia", "anio": 2020, "area": "Ciencia de Datos"},
        ],
        "idiomas": [
            {"idioma": "Español", "lectura": "Nativo", "escritura": "Nativo", "conversacion": "Nativo"},
            {"idioma": "Inglés", "lectura": "Avanzado", "escritura": "Avanzado", "conversacion": "Intermedio"},
        ],
        "lineas": ["Big data para la agricultura", "Datos abiertos"],
        "competencias": ["Apache Spark", "Python"],
        "producciones": [
            {"tipo": "Artículo científico", "titulo": "Minería de datos en cultivos de café", "anio": 2025, "detalle": "Revista Ingeniería e Investigación"},
            {"tipo": "Proyecto de investigación", "titulo": "Plataforma de datos abiertos agrícolas", "anio": 2026, "detalle": "Minciencias"},
        ],
        "estado": "Pendiente",
        "registro": "2026-11-27 08:45",
        "enviado": "2026-12-05 10:25",
        "revisado": "",
        "comentario": "",
    },
    {
        "correo": "sofia.benitez@correo.com",
        "nombres": "Sofía",
        "apellidos": "Benítez",
        "cargo": "Estudiante",
        "tipo": "Estudiante",
        "institucion": "UIDE",
        "ciudad": "Quito",
        "pais": "Ecuador",
        "area": "Ingeniería de Software",
        "subareas": "Desarrollo web",
        "palabras_clave": "React, FastAPI, aplicaciones web",
        "biografia": "Estudio Ingeniería en Software en la UIDE. Me gusta crear aplicaciones web que resuelvan problemas de mi comunidad.",
        "orcid": "0000-0003-7701-2258",
        "scholar": "sBenitez10",
        "scopus": "57210000110",
        "enlace": "Sofia-Benitez",
        "formaciones": [
            {"titulo": "Ingeniería en Software", "nivel": "Licenciatura", "universidad": "UIDE", "pais": "Ecuador", "anio": 2027, "area": "Ingeniería de Software"},
        ],
        "idiomas": [
            {"idioma": "Español", "lectura": "Nativo", "escritura": "Nativo", "conversacion": "Nativo"},
            {"idioma": "Inglés", "lectura": "Intermedio", "escritura": "Básico", "conversacion": "Básico"},
        ],
        "lineas": ["Desarrollo de aplicaciones web"],
        "competencias": ["React"],
        "producciones": [
            {"tipo": "Proyecto de investigación", "titulo": "Aplicación para reportar baches en Quito", "anio": 2026, "detalle": "Proyecto integrador de quinto semestre"},
        ],
        "estado": "Devuelto",
        "registro": "2026-11-28 15:30",
        "enviado": "2026-12-01 17:00",
        "revisado": "2026-12-02 09:20",
        "comentario": "Agrega tu fotografía y al menos una producción científica.",
    },
]


def crear_usuario(session, datos, rol):
    usuario = Usuarios(correo=datos["correo"], clave=cifrar_clave(CLAVE), rol=rol)
    session.add(usuario)
    session.commit()
    session.refresh(usuario)

    perfil = Perfiles(
        usuario_id=usuario.id,
        nombres=datos["nombres"],
        apellidos=datos["apellidos"],
        pais=datos["pais"],
        ciudad=datos["ciudad"],
        institucion=datos["institucion"],
        cargo=datos["cargo"],
        tipo=datos["tipo"],
    )
    session.add(perfil)
    session.commit()
    session.refresh(perfil)
    return usuario, perfil


def cargar_datos(session):
    acciones = []

    ids_personal = {}
    for datos in PERSONAL:
        usuario, perfil = crear_usuario(session, datos, datos["rol"])
        ids_personal[datos["rol"]] = usuario.id
    admin_id = ids_personal["Administrador"]
    validador_id = ids_personal["Validador"]
    acciones.append([PERSONAL[0]["registro"], admin_id, "Creó su cuenta"])
    acciones.append([PERSONAL[1]["registro"], admin_id, "Creó el usuario " + PERSONAL[1]["correo"] + " con rol Validador"])

    ids_areas = {}
    for nombre in AREAS:
        area = Areas(nombre=nombre)
        session.add(area)
        session.commit()
        session.refresh(area)
        ids_areas[nombre] = area.id
        acciones.append([FECHA_AREAS, admin_id, "Creó el área " + nombre])

    for datos in ACADEMICOS:
        usuario, perfil = crear_usuario(session, datos, "Academico")

        perfil.biografia = datos["biografia"]
        perfil.area_id = ids_areas[datos["area"]]
        perfil.subareas = datos["subareas"]
        perfil.palabras_clave = datos["palabras_clave"]
        perfil.orcid = "https://orcid.org/" + datos["orcid"]
        perfil.scholar = "https://scholar.google.com/citations?user=" + datos["scholar"]
        perfil.scopus = "https://www.scopus.com/authid/detail.uri?authorId=" + datos["scopus"]
        perfil.researchgate = "https://www.researchgate.net/profile/" + datos["enlace"]
        perfil.linkedin = "https://www.linkedin.com/in/" + datos["enlace"].lower()
        perfil.estado = datos["estado"]
        session.add(perfil)

        for f in datos["formaciones"]:
            session.add(Formaciones(
                titulo=f["titulo"],
                nivel=f["nivel"],
                universidad=f["universidad"],
                pais=f["pais"],
                anio=f["anio"],
                area=f["area"],
                perfil_id=perfil.id,
            ))

        for i in datos["idiomas"]:
            session.add(Idiomas(
                idioma=i["idioma"],
                lectura=i["lectura"],
                escritura=i["escritura"],
                conversacion=i["conversacion"],
                perfil_id=perfil.id,
            ))

        for nombre in datos["lineas"]:
            session.add(Lineas(nombre=nombre, perfil_id=perfil.id))

        for nombre in datos["competencias"]:
            session.add(Competencias(nombre=nombre, perfil_id=perfil.id))

        for p in datos["producciones"]:
            session.add(Producciones(
                tipo=p["tipo"],
                titulo=p["titulo"],
                anio=p["anio"],
                detalle=p["detalle"],
                perfil_id=perfil.id,
            ))

        session.add(Historial(
            estado="Pendiente",
            comentario="Envió su perfil a revisión",
            fecha=datos["enviado"],
            perfil_id=perfil.id,
        ))
        acciones.append([datos["registro"], usuario.id, "Creó su cuenta"])
        acciones.append([datos["enviado"], usuario.id, "Envió su perfil a revisión"])

        if datos["estado"] != "Pendiente":
            session.add(Historial(
                estado=datos["estado"],
                comentario=datos["comentario"],
                fecha=datos["revisado"],
                perfil_id=perfil.id,
                validador_id=validador_id,
            ))
            verbo = "Aprobó"
            if datos["estado"] == "Devuelto":
                verbo = "Devolvió"
            acciones.append([datos["revisado"], validador_id, verbo + " el perfil de " + datos["nombres"] + " " + datos["apellidos"]])

        session.commit()

    acciones.sort()
    acciones.append([fecha_actual(), admin_id, "Cargó los datos de prueba"])
    for accion in acciones:
        session.add(Auditorias(fecha=accion[0], usuario_id=accion[1], accion=accion[2]))
    session.commit()


def mostrar_resumen(session):
    por_estado = {"Borrador": 0, "Pendiente": 0, "Aprobado": 0, "Devuelto": 0, "Rechazado": 0}
    for perfil in session.exec(select(Perfiles)).all():
        por_estado[perfil.estado] = por_estado[perfil.estado] + 1

    print("Datos de prueba creados")
    print("Usuarios: " + str(len(session.exec(select(Usuarios)).all())))
    print("Áreas: " + str(len(session.exec(select(Areas)).all())))
    print("Perfiles por estado:")
    for estado in por_estado:
        print("  " + estado + ": " + str(por_estado[estado]))

    print("")
    print("Correo".ljust(32) + "Rol".ljust(16) + "Clave")
    print("-" * 58)
    for usuario in session.exec(select(Usuarios)).all():
        print(usuario.correo.ljust(32) + usuario.rol.ljust(16) + CLAVE)


SQLModel.metadata.create_all(engine)

with Session(engine) as session:
    if len(session.exec(select(Usuarios)).all()) > 0:
        print("La base ya tiene datos. Borra db.sqlite3 si quieres empezar de cero.")
    else:
        cargar_datos(session)
        mostrar_resumen(session)
