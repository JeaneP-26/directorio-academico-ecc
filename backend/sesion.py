from datetime import datetime, timezone
from typing import Annotated

from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlmodel import select

from db import SessionDep
from models import Usuarios, Sesiones

seguridad = HTTPBearer(auto_error=False)


def usuario_actual(session: SessionDep, credenciales: HTTPAuthorizationCredentials | None = Depends(seguridad)):
    mensaje = "Tu sesión no es válida. Vuelve a iniciar sesión"

    if credenciales is None:
        raise HTTPException(status_code=401, detail=mensaje)

    token = credenciales.credentials

    encontrada = None
    for sesion in session.exec(select(Sesiones)).all():
        if sesion.token == token:
            encontrada = sesion

    if not encontrada:
        raise HTTPException(status_code=401, detail=mensaje)

    if encontrada.expira < datetime.now(timezone.utc):
        session.delete(encontrada)
        session.commit()
        raise HTTPException(status_code=401, detail=mensaje)

    usuario = session.get(Usuarios, encontrada.usuario_id)
    if not usuario or not usuario.activo:
        raise HTTPException(status_code=401, detail=mensaje)
    return usuario


UsuarioDep = Annotated[Usuarios, Depends(usuario_actual)]


def revisar_rol(usuario, roles):
    if usuario.rol not in roles:
        raise HTTPException(status_code=403, detail="No tienes permiso para hacer esto")
