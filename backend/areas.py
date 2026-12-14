from fastapi import APIRouter, HTTPException
from sqlmodel import select

from db import SessionDep
from models import Areas, AreasCrear, Perfiles
from usuarios import registrar_accion
from sesion import UsuarioDep, revisar_rol

router = APIRouter(prefix="/areas", tags=["Áreas de conocimiento"])


@router.get("/")
def listar_areas(session: SessionDep):
    return session.exec(select(Areas)).all()


@router.post("/")
def crear_area(datos: AreasCrear, usuario: UsuarioDep, session: SessionDep):
    revisar_rol(usuario, ["Administrador"])

    nombre = datos.nombre.strip()
    if nombre == "":
        raise HTTPException(status_code=400, detail="Escribe el nombre del área")

    for area in session.exec(select(Areas)).all():
        if area.nombre.lower() == nombre.lower():
            raise HTTPException(status_code=400, detail="Ya existe un área con ese nombre")

    nueva = Areas(nombre=nombre)
    session.add(nueva)
    session.commit()
    registrar_accion(session, usuario.id, "Creó el área " + nombre)
    session.refresh(nueva)
    return nueva


@router.put("/{area_id}")
def editar_area(area_id: int, datos: AreasCrear, usuario: UsuarioDep, session: SessionDep):
    revisar_rol(usuario, ["Administrador"])

    area = session.get(Areas, area_id)
    if not area:
        raise HTTPException(status_code=404, detail="No se encontró el área")

    nombre = datos.nombre.strip()
    if nombre == "":
        raise HTTPException(status_code=400, detail="Escribe el nombre del área")

    for otra in session.exec(select(Areas)).all():
        if otra.id != area.id and otra.nombre.lower() == nombre.lower():
            raise HTTPException(status_code=400, detail="Ya existe un área con ese nombre")

    area.nombre = nombre
    session.add(area)
    session.commit()
    registrar_accion(session, usuario.id, "Editó el área " + nombre)
    session.refresh(area)
    return area


@router.delete("/{area_id}")
def borrar_area(area_id: int, usuario: UsuarioDep, session: SessionDep):
    revisar_rol(usuario, ["Administrador"])

    area = session.get(Areas, area_id)
    if not area:
        raise HTTPException(status_code=404, detail="No se encontró el área")

    for perfil in session.exec(select(Perfiles)).all():
        if perfil.area_id == area.id:
            raise HTTPException(status_code=400, detail="No se puede borrar: hay perfiles que usan esta área")

    nombre = area.nombre
    session.delete(area)
    session.commit()
    registrar_accion(session, usuario.id, "Eliminó el área " + nombre)
    return {"mensaje": "Área eliminada"}
