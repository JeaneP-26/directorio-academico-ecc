from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from db import create_all_table
import models
import usuarios
import areas
import perfiles
import solicitudes
import directorio
import admin

app = FastAPI(lifespan=create_all_table)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(usuarios.router)
app.include_router(areas.router)
app.include_router(perfiles.router)
app.include_router(solicitudes.router)
app.include_router(directorio.router)
app.include_router(admin.router)


@app.get("/")
def inicio():
    return {"mensaje": "API del Directorio Académico ECC"}