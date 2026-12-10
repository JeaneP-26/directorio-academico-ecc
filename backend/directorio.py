from fastapi import APIRouter, HTTPException
from sqlmodel import select

from db import SessionDep
from models import Perfiles, Areas
from perfiles import perfil_completo, NIVELES, TIPOS_PRODUCCION

router = APIRouter(prefix="/directorio", tags=["Directorio público"])


def perfiles_aprobados(session):
    lista = []
    for perfil in session.exec(select(Perfiles)).all():
        if perfil.estado == "Aprobado":
            lista.append(perfil)
    return lista


@router.get("/opciones")
def opciones(session: SessionDep):
    idiomas = []
    paises = []
    for perfil in perfiles_aprobados(session):
        if perfil.pais not in paises:
            paises.append(perfil.pais)
        for idioma in perfil.idiomas:
            if idioma.idioma not in idiomas:
                idiomas.append(idioma.idioma)

    return {
        "areas": session.exec(select(Areas)).all(),
        "niveles": NIVELES,
        "idiomas": idiomas,
        "paises": paises,
        "producciones": TIPOS_PRODUCCION,
    }


@router.get("/")
def buscar(
    session: SessionDep,
    texto: str = "",
    area_id: int = 0,
    subarea: str = "",
    formacion: str = "",
    nivel: str = "",
    idioma: str = "",
    pais: str = "",
    produccion: str = "",
    palabra: str = "",
):
    resultados = []
    for perfil in perfiles_aprobados(session):
        cumple = True

        if texto != "":
            buscado = texto.lower()
            nombre_completo = perfil.nombres + " " + perfil.apellidos
            if (
                buscado not in perfil.nombres.lower()
                and buscado not in perfil.apellidos.lower()
                and buscado not in nombre_completo.lower()
                and buscado not in perfil.institucion.lower()
                and buscado not in perfil.pais.lower()
            ):
                cumple = False

        if area_id != 0 and perfil.area_id != area_id:
            cumple = False

        if subarea != "" and subarea.lower() not in perfil.subareas.lower():
            cumple = False

        if formacion != "":
            encontrado = False
            for f in perfil.formaciones:
                if formacion.lower() in f.titulo.lower():
                    encontrado = True
            if not encontrado:
                cumple = False

        if nivel != "":
            encontrado = False
            for f in perfil.formaciones:
                if f.nivel.lower() == nivel.lower():
                    encontrado = True
            if not encontrado:
                cumple = False

        if idioma != "":
            encontrado = False
            for i in perfil.idiomas:
                if i.idioma.lower() == idioma.lower():
                    encontrado = True
            if not encontrado:
                cumple = False

        if pais != "" and perfil.pais.lower() != pais.lower():
            cumple = False

        if produccion != "":
            encontrado = False
            for p in perfil.producciones:
                if p.tipo.lower() == produccion.lower():
                    encontrado = True
            if not encontrado:
                cumple = False

        if palabra != "":
            encontrado = False
            if palabra.lower() in perfil.palabras_clave.lower():
                encontrado = True
            for linea in perfil.lineas:
                if palabra.lower() in linea.nombre.lower():
                    encontrado = True
            if not encontrado:
                cumple = False

        if cumple:
            nombre_area = ""
            if perfil.area:
                nombre_area = perfil.area.nombre

            nombres_idiomas = []
            for i in perfil.idiomas:
                nombres_idiomas.append(i.idioma)

            resultados.append({
                "id": perfil.id,
                "nombres": perfil.nombres,
                "apellidos": perfil.apellidos,
                "foto": perfil.foto,
                "cargo": perfil.cargo,
                "institucion": perfil.institucion,
                "pais": perfil.pais,
                "area": nombre_area,
                "idiomas": nombres_idiomas,
            })

    return {"total": len(resultados), "perfiles": resultados}


@router.get("/{perfil_id}")
def ver_perfil_publico(perfil_id: int, session: SessionDep):
    perfil = session.get(Perfiles, perfil_id)
    if not perfil or perfil.estado != "Aprobado":
        raise HTTPException(status_code=404, detail="Este perfil no existe o todavía no está publicado")

    datos = perfil_completo(perfil)
    del datos["historial"]
    del datos["usuario_id"]
    return datos
