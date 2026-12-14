from fastapi import APIRouter, HTTPException
from sqlmodel import select

from db import SessionDep
from models import (
    Perfiles,
    PerfilesEditar,
    Areas,
    Formaciones,
    FormacionesCrear,
    Idiomas,
    IdiomasCrear,
    Lineas,
    Competencias,
    TextoCrear,
    Producciones,
    ProduccionesCrear,
    Historial,
)
from usuarios import registrar_accion, fecha_actual
from sesion import UsuarioDep, revisar_rol

router = APIRouter(prefix="/perfiles", tags=["Mi perfil"])

TODOS = ["Academico", "Validador", "Administrador"]
NIVELES = ["Licenciatura", "Especialización", "Maestría", "Doctorado", "Posdoctorado"]
NIVELES_IDIOMA = ["Básico", "Intermedio", "Avanzado", "Nativo"]
TIPOS_PRODUCCION = [
    "Artículo científico",
    "Libro",
    "Capítulo de libro",
    "Patente",
    "Proyecto de investigación",
    "Dirección de tesis",
]


def buscar_mi_perfil(session, usuario):
    revisar_rol(usuario, TODOS)
    for perfil in session.exec(select(Perfiles)).all():
        if perfil.usuario_id == usuario.id:
            return perfil
    raise HTTPException(status_code=404, detail="No se encontró tu perfil")


def perfil_completo(perfil):
    datos = perfil.model_dump()
    datos["area"] = ""
    if perfil.area:
        datos["area"] = perfil.area.nombre
    datos["formaciones"] = perfil.formaciones
    datos["idiomas"] = perfil.idiomas
    datos["lineas"] = perfil.lineas
    datos["competencias"] = perfil.competencias
    datos["producciones"] = perfil.producciones
    datos["historial"] = perfil.historial
    return datos


def borrar_de_mi_perfil(session, tabla, item_id, perfil):
    item = session.get(tabla, item_id)
    if not item or item.perfil_id != perfil.id:
        raise HTTPException(status_code=404, detail="No se encontró ese registro")
    session.delete(item)
    session.commit()


@router.get("/mio")
def ver_mi_perfil(usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)
    return perfil_completo(perfil)


@router.put("/mio")
def editar_mi_perfil(datos: PerfilesEditar, usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)

    if datos.nombres.strip() == "" or datos.apellidos.strip() == "":
        raise HTTPException(status_code=400, detail="Los nombres y apellidos son obligatorios")
    if datos.area_id is not None and not session.get(Areas, datos.area_id):
        raise HTTPException(status_code=400, detail="El área seleccionada no existe")

    perfil.nombres = datos.nombres
    perfil.apellidos = datos.apellidos
    perfil.foto = datos.foto
    perfil.pais = datos.pais
    perfil.ciudad = datos.ciudad
    perfil.institucion = datos.institucion
    perfil.cargo = datos.cargo
    perfil.tipo = datos.tipo
    perfil.biografia = datos.biografia
    perfil.area_id = datos.area_id
    perfil.subareas = datos.subareas
    perfil.palabras_clave = datos.palabras_clave
    perfil.orcid = datos.orcid
    perfil.scholar = datos.scholar
    perfil.scopus = datos.scopus
    perfil.researchgate = datos.researchgate
    perfil.linkedin = datos.linkedin

    session.add(perfil)
    session.commit()
    registrar_accion(session, usuario.id, "Actualizó su información personal")
    session.refresh(perfil)
    return perfil_completo(perfil)


@router.post("/mio/formaciones")
def agregar_formacion(datos: FormacionesCrear, usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)

    if datos.nivel not in NIVELES:
        raise HTTPException(status_code=400, detail="El nivel de formación no es válido")
    if datos.anio < 1950 or datos.anio > 2030:
        raise HTTPException(status_code=400, detail="El año debe estar entre 1950 y 2030")

    formacion = Formaciones(
        titulo=datos.titulo,
        nivel=datos.nivel,
        universidad=datos.universidad,
        pais=datos.pais,
        anio=datos.anio,
        area=datos.area,
        perfil_id=perfil.id,
    )
    session.add(formacion)
    session.commit()
    registrar_accion(session, usuario.id, "Agregó una formación académica")
    session.refresh(formacion)
    return formacion


@router.delete("/mio/formaciones/{formacion_id}")
def borrar_formacion(formacion_id: int, usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)
    borrar_de_mi_perfil(session, Formaciones, formacion_id, perfil)
    registrar_accion(session, usuario.id, "Eliminó una formación académica")
    return {"mensaje": "Formación eliminada"}


@router.post("/mio/idiomas")
def agregar_idioma(datos: IdiomasCrear, usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)

    if datos.lectura not in NIVELES_IDIOMA:
        raise HTTPException(status_code=400, detail="El nivel de lectura no es válido")
    if datos.escritura not in NIVELES_IDIOMA:
        raise HTTPException(status_code=400, detail="El nivel de escritura no es válido")
    if datos.conversacion not in NIVELES_IDIOMA:
        raise HTTPException(status_code=400, detail="El nivel de conversación no es válido")

    idioma = Idiomas(
        idioma=datos.idioma,
        lectura=datos.lectura,
        escritura=datos.escritura,
        conversacion=datos.conversacion,
        perfil_id=perfil.id,
    )
    session.add(idioma)
    session.commit()
    registrar_accion(session, usuario.id, "Agregó un idioma")
    session.refresh(idioma)
    return idioma


@router.delete("/mio/idiomas/{idioma_id}")
def borrar_idioma(idioma_id: int, usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)
    borrar_de_mi_perfil(session, Idiomas, idioma_id, perfil)
    registrar_accion(session, usuario.id, "Eliminó un idioma")
    return {"mensaje": "Idioma eliminado"}


@router.post("/mio/lineas")
def agregar_linea(datos: TextoCrear, usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)

    if datos.nombre.strip() == "":
        raise HTTPException(status_code=400, detail="Escribe el nombre de la línea de investigación")

    linea = Lineas(nombre=datos.nombre, perfil_id=perfil.id)
    session.add(linea)
    session.commit()
    registrar_accion(session, usuario.id, "Agregó una línea de investigación")
    session.refresh(linea)
    return linea


@router.delete("/mio/lineas/{linea_id}")
def borrar_linea(linea_id: int, usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)
    borrar_de_mi_perfil(session, Lineas, linea_id, perfil)
    registrar_accion(session, usuario.id, "Eliminó una línea de investigación")
    return {"mensaje": "Línea de investigación eliminada"}


@router.post("/mio/competencias")
def agregar_competencia(datos: TextoCrear, usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)

    if datos.nombre.strip() == "":
        raise HTTPException(status_code=400, detail="Escribe el nombre de la competencia")

    competencia = Competencias(nombre=datos.nombre, perfil_id=perfil.id)
    session.add(competencia)
    session.commit()
    registrar_accion(session, usuario.id, "Agregó una competencia")
    session.refresh(competencia)
    return competencia


@router.delete("/mio/competencias/{competencia_id}")
def borrar_competencia(competencia_id: int, usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)
    borrar_de_mi_perfil(session, Competencias, competencia_id, perfil)
    registrar_accion(session, usuario.id, "Eliminó una competencia")
    return {"mensaje": "Competencia eliminada"}


@router.post("/mio/producciones")
def agregar_produccion(datos: ProduccionesCrear, usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)

    if datos.tipo not in TIPOS_PRODUCCION:
        raise HTTPException(status_code=400, detail="El tipo de producción no es válido")

    produccion = Producciones(
        tipo=datos.tipo,
        titulo=datos.titulo,
        anio=datos.anio,
        detalle=datos.detalle,
        perfil_id=perfil.id,
    )
    session.add(produccion)
    session.commit()
    registrar_accion(session, usuario.id, "Agregó una producción académica")
    session.refresh(produccion)
    return produccion


@router.delete("/mio/producciones/{produccion_id}")
def borrar_produccion(produccion_id: int, usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)
    borrar_de_mi_perfil(session, Producciones, produccion_id, perfil)
    registrar_accion(session, usuario.id, "Eliminó una producción académica")
    return {"mensaje": "Producción eliminada"}


@router.post("/mio/enviar")
def enviar_a_revision(usuario: UsuarioDep, session: SessionDep):
    perfil = buscar_mi_perfil(session, usuario)

    if perfil.estado != "Borrador" and perfil.estado != "Devuelto":
        raise HTTPException(status_code=400, detail="Tu perfil ya fue enviado a revisión")
    if perfil.area_id is None:
        raise HTTPException(status_code=400, detail="Debes elegir tu área de conocimiento")
    if len(perfil.formaciones) == 0:
        raise HTTPException(status_code=400, detail="Debes agregar al menos una formación académica")
    if len(perfil.idiomas) == 0:
        raise HTTPException(status_code=400, detail="Debes agregar al menos un idioma")

    perfil.estado = "Pendiente"
    historial = Historial(
        estado="Pendiente",
        comentario="Envió su perfil a revisión",
        fecha=fecha_actual(),
        perfil_id=perfil.id,
    )
    session.add(perfil)
    session.add(historial)
    session.commit()
    registrar_accion(session, usuario.id, "Envió su perfil a revisión")
    session.refresh(perfil)
    return {"mensaje": "Tu perfil fue enviado a revisión", "estado": perfil.estado}
