import hashlib
import os
import secrets
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, HTTPException
from sqlmodel import select

from db import SessionDep
from models import Usuarios, UsuariosRegistro, UsuariosLogin, Perfiles, Auditorias, Sesiones
from sesion import UsuarioDep

router = APIRouter(prefix="/usuarios", tags=["Usuarios"])


def cifrar_clave(clave):
    sal = os.urandom(16).hex()
    resultado = hashlib.pbkdf2_hmac("sha256", clave.encode(), sal.encode(), 100000).hex()
    return sal + "$" + resultado


def revisar_clave(clave, guardada):
    partes = guardada.split("$")
    sal = partes[0]
    resultado = hashlib.pbkdf2_hmac("sha256", clave.encode(), sal.encode(), 100000).hex()
    return resultado == partes[1]


def fecha_actual():
    return datetime.now().strftime("%Y-%m-%d %H:%M")


def registrar_accion(session, usuario_id, accion):
    session.add(Auditorias(accion=accion, fecha=fecha_actual(), usuario_id=usuario_id))
    session.commit()


def datos_sesion(session, usuario):
    perfil = None
    for p in session.exec(select(Perfiles)).all():
        if p.usuario_id == usuario.id:
            perfil = p

    return {
        "id": usuario.id,
        "correo": usuario.correo,
        "rol": usuario.rol,
        "nombres": perfil.nombres,
        "apellidos": perfil.apellidos,
        "perfil_id": perfil.id,
    }


@router.post("/registro")
def registro(datos: UsuariosRegistro, session: SessionDep):
    if "@" not in datos.correo:
        raise HTTPException(status_code=400, detail="Escribe un correo válido")
    if len(datos.clave) < 8:
        raise HTTPException(status_code=400, detail="La contraseña debe tener mínimo 8 caracteres")

    usuarios = session.exec(select(Usuarios)).all()
    for usuario in usuarios:
        if usuario.correo == datos.correo:
            raise HTTPException(status_code=400, detail="Ese correo ya está registrado")

    rol = "Academico"
    if len(usuarios) == 0:
        rol = "Administrador"

    nuevo = Usuarios(correo=datos.correo, clave=cifrar_clave(datos.clave), rol=rol)
    session.add(nuevo)
    session.commit()
    session.refresh(nuevo)

    perfil = Perfiles(
        usuario_id=nuevo.id,
        nombres=datos.nombres,
        apellidos=datos.apellidos,
        pais=datos.pais,
        ciudad=datos.ciudad,
        institucion=datos.institucion,
        cargo=datos.cargo,
        tipo=datos.tipo,
    )
    session.add(perfil)
    session.commit()

    registrar_accion(session, nuevo.id, "Creó su cuenta")
    return {"mensaje": "Cuenta creada", "id": nuevo.id, "rol": nuevo.rol}


@router.post("/login")
def login(datos: UsuariosLogin, session: SessionDep):
    encontrado = None
    for usuario in session.exec(select(Usuarios)).all():
        if usuario.correo == datos.correo:
            encontrado = usuario

    if not encontrado or not revisar_clave(datos.clave, encontrado.clave):
        raise HTTPException(status_code=401, detail="Correo o contraseña incorrectos")
    if not encontrado.activo:
        raise HTTPException(status_code=403, detail="Tu cuenta está desactivada")

    token = secrets.token_hex(32)
    nueva = Sesiones(token=token, usuario_id=encontrado.id, expira=datetime.now(timezone.utc) + timedelta(hours=8))
    session.add(nueva)
    session.commit()

    registrar_accion(session, encontrado.id, "Inició sesión")
    respuesta = datos_sesion(session, encontrado)
    respuesta["token"] = token
    return respuesta


@router.post("/logout")
def logout(usuario: UsuarioDep, session: SessionDep):
    for sesion in session.exec(select(Sesiones)).all():
        if sesion.usuario_id == usuario.id:
            session.delete(sesion)
    session.commit()

    registrar_accion(session, usuario.id, "Cerró sesión")
    return {"mensaje": "Sesión cerrada"}


@router.get("/yo")
def yo(usuario: UsuarioDep, session: SessionDep):
    return datos_sesion(session, usuario)
