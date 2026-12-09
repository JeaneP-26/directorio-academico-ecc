from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from db import create_all_table
import models
import usuarios

app = FastAPI(lifespan=create_all_table)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(usuarios.router)


@app.get("/")
def inicio():
    return {"mensaje": "API del Directorio Académico ECC"}