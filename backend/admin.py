from fastapi import APIRouter, HTTPException
from sqlmodel import select

from db import SessionDep
from models import (
    Usuarios,
    UsuariosAdminCrear,
    UsuariosRol,
    UsuariosEstado,
    Perfiles,
    Areas,
    Auditorias,
    Sesiones,
)
from usuarios import cifrar_clave, registrar_accion
from sesion import UsuarioDep, revisar_rol
from perfiles import perfil_completo

router = APIRouter(prefix="/admin", tags=["Administración"])

ROLES = ["Administrador", "Validador", "Academico"]


@router.get("/resumen")
def resumen(usuario: UsuarioDep, session: SessionDep):
    revisar_rol(usuario, ["Administrador"])

    perfiles = session.exec(select(Perfiles)).all()
    usuarios = session.exec(select(Usuarios)).all()

    por_estado = {"Borrador": 0, "Pendiente": 0, "Aprobado": 0, "Devuelto": 0, "Rechazado": 0}
    instituciones = []
    for perfil in perfiles:
        if perfil.estado in por_estado:
            por_estado[perfil.estado] = por_estado[perfil.estado] + 1
        if perfil.institucion.lower() not in instituciones:
            instituciones.append(perfil.institucion.lower())

    por_area = []
    for area in session.exec(select(Areas)).all():
        cantidad = 0
        for perfil in perfiles:
            if perfil.area_id == area.id and perfil.estado == "Aprobado":
                cantidad = cantidad + 1
        por_area.append({"area": area.nombre, "perfiles": cantidad})

    return {
        "perfiles_publicados": por_estado["Aprobado"],
        "usuarios": len(usuarios),
        "pendientes": por_estado["Pendiente"],
        "instituciones": len(instituciones),
        "por_estado": por_estado,
        "por_area": por_area,
    }


@router.get("/usuarios")
def listar_usuarios(usuario: UsuarioDep, session: SessionDep, texto: str = "", rol: str = "", estado: str = ""):
    revisar_rol(usuario, ["Administrador"])

    perfiles = session.exec(select(Perfiles)).all()
    lista = []
    for cuenta in session.exec(select(Usuarios)).all():
        perfil = None
        for p in perfiles:
            if p.usuario_id == cuenta.id:
                perfil = p

        nombres = ""
        apellidos = ""
        perfil_id = None
        estado_perfil = ""
        if perfil:
            nombres = perfil.nombres
            apellidos = perfil.apellidos
            perfil_id = perfil.id
            estado_perfil = perfil.estado

        cumple = True
        if texto != "":
            buscado = texto.lower()
            if (
                buscado not in cuenta.correo.lower()
                and buscado not in nombres.lower()
                and buscado not in apellidos.lower()
            ):
                cumple = False
        if rol != "" and cuenta.rol != rol:
            cumple = False
        if estado == "activo" and not cuenta.activo:
            cumple = False
        if estado == "inactivo" and cuenta.activo:
            cumple = False

        if cumple:
            lista.append({
                "id": cuenta.id,
                "correo": cuenta.correo,
                "rol": cuenta.rol,
                "activo": cuenta.activo,
                "nombres": nombres,
                "apellidos": apellidos,
                "perfil_id": perfil_id,
                "estado_perfil": estado_perfil,
            })
    return lista


@router.post("/usuarios")
def crear_usuario(datos: UsuariosAdminCrear, usuario: UsuarioDep, session: SessionDep):
    revisar_rol(usuario, ["Administrador"])

    if "@" not in datos.correo:
        raise HTTPException(status_code=400, detail="Escribe un correo válido")
    if len(datos.clave) < 8:
        raise HTTPException(status_code=400, detail="La contraseña debe tener mínimo 8 caracteres")
    if len(datos.clave.encode()) > 72:
        raise HTTPException(status_code=400, detail="La contraseña puede tener máximo 72 caracteres")
    if datos.rol not in ROLES:
        raise HTTPException(status_code=400, detail="El rol no es válido")

    for cuenta in session.exec(select(Usuarios)).all():
        if cuenta.correo == datos.correo:
            raise HTTPException(status_code=400, detail="Ese correo ya está registrado")

    nuevo = Usuarios(correo=datos.correo, clave=cifrar_clave(datos.clave), rol=datos.rol)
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

    registrar_accion(session, usuario.id, "Creó el usuario " + datos.correo + " con rol " + datos.rol)
    session.refresh(nuevo)
    return {"mensaje": "Usuario creado", "id": nuevo.id, "rol": nuevo.rol}


@router.put("/usuarios/{id}/rol")
def cambiar_rol(id: int, datos: UsuariosRol, usuario: UsuarioDep, session: SessionDep):
    revisar_rol(usuario, ["Administrador"])

    elegido = session.get(Usuarios, id)
    if not elegido:
        raise HTTPException(status_code=404, detail="No se encontró el usuario")
    if datos.rol not in ROLES:
        raise HTTPException(status_code=400, detail="El rol no es válido")
    if id == usuario.id:
        raise HTTPException(status_code=400, detail="No puedes cambiar tu propio rol")

    elegido.rol = datos.rol
    session.add(elegido)
    session.commit()
    registrar_accion(session, usuario.id, "Cambió el rol de " + elegido.correo + " a " + datos.rol)
    session.refresh(elegido)
    return {"mensaje": "Rol actualizado", "rol": elegido.rol}


@router.put("/usuarios/{id}/estado")
def cambiar_estado(id: int, datos: UsuariosEstado, usuario: UsuarioDep, session: SessionDep):
    revisar_rol(usuario, ["Administrador"])

    elegido = session.get(Usuarios, id)
    if not elegido:
        raise HTTPException(status_code=404, detail="No se encontró el usuario")
    if id == usuario.id and not datos.activo:
        raise HTTPException(status_code=400, detail="No puedes desactivar tu propia cuenta")

    elegido.activo = datos.activo
    session.add(elegido)
    if not datos.activo:
        for sesion in session.exec(select(Sesiones)).all():
            if sesion.usuario_id == elegido.id:
                session.delete(sesion)
    session.commit()

    accion = "Desactivó la cuenta de "
    if datos.activo:
        accion = "Activó la cuenta de "
    registrar_accion(session, usuario.id, accion + elegido.correo)
    session.refresh(elegido)
    return {"mensaje": "Estado actualizado", "activo": elegido.activo}


@router.get("/perfiles")
def listar_perfiles(usuario: UsuarioDep, session: SessionDep, estado: str = ""):
    revisar_rol(usuario, ["Administrador"])

    lista = []
    for perfil in session.exec(select(Perfiles)).all():
        if estado != "" and perfil.estado != estado:
            continue

        nombre_area = ""
        if perfil.area:
            nombre_area = perfil.area.nombre

        lista.append({
            "id": perfil.id,
            "nombres": perfil.nombres,
            "apellidos": perfil.apellidos,
            "tipo": perfil.tipo,
            "institucion": perfil.institucion,
            "area": nombre_area,
            "estado": perfil.estado,
        })
    return lista


@router.get("/perfiles/{perfil_id}")
def ver_perfil(perfil_id: int, usuario: UsuarioDep, session: SessionDep):
    revisar_rol(usuario, ["Administrador"])

    perfil = session.get(Perfiles, perfil_id)
    if not perfil:
        raise HTTPException(status_code=404, detail="No se encontró el perfil")
    return perfil_completo(perfil)


@router.get("/auditoria")
def auditoria(usuario: UsuarioDep, session: SessionDep):
    revisar_rol(usuario, ["Administrador"])

    acciones = []
    for registro in session.exec(select(Auditorias)).all():
        acciones.append(registro)
    acciones.reverse()

    lista = []
    for registro in acciones:
        if len(lista) == 50:
            break

        correo = ""
        if registro.usuario_id:
            autor = session.get(Usuarios, registro.usuario_id)
            if autor:
                correo = autor.correo

        lista.append({
            "id": registro.id,
            "accion": registro.accion,
            "fecha": registro.fecha,
            "correo": correo,
        })
    return lista
