from fastapi import APIRouter, HTTPException
from sqlmodel import select

from db import SessionDep
from models import Areas, AreasCrear
from usuarios import revisar_rol, registrar_accion

router = APIRouter(prefix="/areas", tags=["Áreas de conocimiento"])


@router.get("/")
def listar_areas(session: SessionDep):
    return session.exec(select(Areas)).all()


@router.post("/")
def crear_area(datos: AreasCrear, usuario_id: int, session: SessionDep):
    revisar_rol(session, usuario_id, ["Administrador"])

    nombre = datos.nombre.strip()
    if nombre == "":
        raise HTTPException(status_code=400, detail="Escribe el nombre del área")

    for area in session.exec(select(Areas)).all():
        if area.nombre.lower() == nombre.lower():
            raise HTTPException(status_code=400, detail="Ya existe un área con ese nombre")

    nueva = Areas(nombre=nombre)
    session.add(nueva)
    session.commit()
    registrar_accion(session, usuario_id, "Creó el área " + nombre)
    session.refresh(nueva)
    return nueva
