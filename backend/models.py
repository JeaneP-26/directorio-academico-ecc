from datetime import datetime

from sqlmodel import SQLModel, Field, Relationship


class Usuarios(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    correo: str = Field(unique=True)
    clave: str
    rol: str = "Academico"
    activo: bool = True


class Areas(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    nombre: str = Field(unique=True)


class Perfiles(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    usuario_id: int = Field(foreign_key="usuarios.id", unique=True)
    nombres: str
    apellidos: str
    foto: str = ""
    pais: str
    ciudad: str
    institucion: str
    cargo: str
    tipo: str
    biografia: str = ""
    area_id: int | None = Field(default=None, foreign_key="areas.id")
    subareas: str = ""
    palabras_clave: str = ""
    orcid: str = ""
    scholar: str = ""
    scopus: str = ""
    researchgate: str = ""
    linkedin: str = ""
    estado: str = "Borrador"

    usuario: Usuarios | None = Relationship()
    area: Areas | None = Relationship()
    formaciones: list["Formaciones"] = Relationship(back_populates="perfil")
    idiomas: list["Idiomas"] = Relationship(back_populates="perfil")
    lineas: list["Lineas"] = Relationship(back_populates="perfil")
    competencias: list["Competencias"] = Relationship(back_populates="perfil")
    producciones: list["Producciones"] = Relationship(back_populates="perfil")
    historial: list["Historial"] = Relationship(back_populates="perfil")


class Formaciones(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    titulo: str
    nivel: str
    universidad: str
    pais: str
    anio: int
    area: str
    perfil_id: int = Field(foreign_key="perfiles.id")

    perfil: Perfiles | None = Relationship(back_populates="formaciones")


class Idiomas(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    idioma: str
    lectura: str
    escritura: str
    conversacion: str
    perfil_id: int = Field(foreign_key="perfiles.id")

    perfil: Perfiles | None = Relationship(back_populates="idiomas")


class Lineas(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    nombre: str
    perfil_id: int = Field(foreign_key="perfiles.id")

    perfil: Perfiles | None = Relationship(back_populates="lineas")


class Competencias(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    nombre: str
    perfil_id: int = Field(foreign_key="perfiles.id")

    perfil: Perfiles | None = Relationship(back_populates="competencias")


class Producciones(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    tipo: str
    titulo: str
    anio: int
    detalle: str = ""
    perfil_id: int = Field(foreign_key="perfiles.id")

    perfil: Perfiles | None = Relationship(back_populates="producciones")


class Historial(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    estado: str
    comentario: str = ""
    fecha: str
    perfil_id: int = Field(foreign_key="perfiles.id")
    validador_id: int | None = Field(default=None, foreign_key="usuarios.id")

    perfil: Perfiles | None = Relationship(back_populates="historial")


class Auditorias(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    accion: str
    fecha: str
    usuario_id: int | None = Field(default=None, foreign_key="usuarios.id")


class Sesiones(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    token: str = Field(unique=True)
    usuario_id: int = Field(foreign_key="usuarios.id")
    expira: datetime


class UsuariosRegistro(SQLModel):
    correo: str
    clave: str
    nombres: str
    apellidos: str
    pais: str
    ciudad: str
    institucion: str
    cargo: str
    tipo: str


class UsuariosLogin(SQLModel):
    correo: str
    clave: str

class AreasCrear(SQLModel):
    nombre: str


class PerfilesEditar(SQLModel):
    nombres: str
    apellidos: str
    foto: str = ""
    pais: str
    ciudad: str
    institucion: str
    cargo: str
    tipo: str
    biografia: str = ""
    area_id: int | None = None
    subareas: str = ""
    palabras_clave: str = ""
    orcid: str = ""
    scholar: str = ""
    scopus: str = ""
    researchgate: str = ""
    linkedin: str = ""


class FormacionesCrear(SQLModel):
    titulo: str
    nivel: str
    universidad: str
    pais: str
    anio: int
    area: str


class IdiomasCrear(SQLModel):
    idioma: str
    lectura: str
    escritura: str
    conversacion: str


class TextoCrear(SQLModel):
    nombre: str


class ProduccionesCrear(SQLModel):
    tipo: str
    titulo: str
    anio: int
    detalle: str = ""


class SolicitudesDecision(SQLModel):
    estado: str
    comentario: str = ""


class UsuariosAdminCrear(SQLModel):
    correo: str
    clave: str
    nombres: str
    apellidos: str
    pais: str
    ciudad: str
    institucion: str
    cargo: str
    tipo: str
    rol: str


class UsuariosRol(SQLModel):
    rol: str


class UsuariosEstado(SQLModel):
    activo: bool
