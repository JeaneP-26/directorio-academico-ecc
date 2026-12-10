from fastapi import APIRouter, HTTPException
from sqlmodel import select

from db import SessionDep
from models import Perfiles, Historial, SolicitudesDecision
from usuarios import revisar_rol, registrar_accion, fecha_actual
from perfiles import perfil_completo

router = APIRouter(prefix="/solicitudes", tags=["Validación de postulaciones"])

REVISORES = ["Validador", "Administrador"]
ESTADOS_DECISION = ["Aprobado", "Rechazado", "Devuelto"]


@router.get("/resumen")
def resumen(usuario_id: int, session: SessionDep):
    revisar_rol(session, usuario_id, REVISORES)

    conteo = {"Pendiente": 0, "Aprobado": 0, "Devuelto": 0, "Rechazado": 0}
    for perfil in session.exec(select(Perfiles)).all():
        if perfil.estado in conteo:
            conteo[perfil.estado] = conteo[perfil.estado] + 1
    return conteo


@router.get("/")
def listar_solicitudes(usuario_id: int, session: SessionDep, estado: str = ""):
    revisar_rol(session, usuario_id, REVISORES)

    lista = []
    for perfil in session.exec(select(Perfiles)).all():
        if perfil.estado == "Borrador":
            continue
        if estado != "" and perfil.estado != estado:
            continue

        fecha = ""
        for registro in perfil.historial:
            fecha = registro.fecha

        lista.append({
            "id": perfil.id,
            "nombres": perfil.nombres,
            "apellidos": perfil.apellidos,
            "tipo": perfil.tipo,
            "institucion": perfil.institucion,
            "estado": perfil.estado,
            "fecha": fecha,
        })
    return lista


@router.get("/{perfil_id}")
def ver_solicitud(perfil_id: int, usuario_id: int, session: SessionDep):
    revisar_rol(session, usuario_id, REVISORES)

    perfil = session.get(Perfiles, perfil_id)
    if not perfil:
        raise HTTPException(status_code=404, detail="No se encontró el perfil")
    if perfil.estado == "Borrador":
        raise HTTPException(status_code=400, detail="Este perfil todavía no fue enviado a revisión")
    return perfil_completo(perfil)


@router.put("/{perfil_id}")
def decidir_solicitud(perfil_id: int, datos: SolicitudesDecision, usuario_id: int, session: SessionDep):
    revisar_rol(session, usuario_id, REVISORES)

    perfil = session.get(Perfiles, perfil_id)
    if not perfil:
        raise HTTPException(status_code=404, detail="No se encontró el perfil")
    if datos.estado not in ESTADOS_DECISION:
        raise HTTPException(status_code=400, detail="La decisión debe ser Aprobado, Rechazado o Devuelto")
    if perfil.estado != "Pendiente":
        raise HTTPException(status_code=400, detail="Solo se pueden revisar solicitudes pendientes")
    if datos.estado != "Aprobado" and datos.comentario.strip() == "":
        raise HTTPException(status_code=400, detail="Escribe un comentario para el postulante")

    perfil.estado = datos.estado
    historial = Historial(
        estado=datos.estado,
        comentario=datos.comentario,
        fecha=fecha_actual(),
        perfil_id=perfil.id,
        validador_id=usuario_id,
    )
    session.add(perfil)
    session.add(historial)
    session.commit()

    accion = "Aprobó"
    if datos.estado == "Rechazado":
        accion = "Rechazó"
    if datos.estado == "Devuelto":
        accion = "Devolvió"
    registrar_accion(session, usuario_id, accion + " el perfil de " + perfil.nombres + " " + perfil.apellidos)
    session.refresh(perfil)
    return {"mensaje": "Solicitud actualizada", "estado": perfil.estado}
