# Directorio Académico ECC

Este es nuestro proyecto integrador de Programación Web y Multimedia en la UIDE. Es una página donde docentes, investigadores, estudiantes y graduados pueden armar su perfil académico. Antes de que un perfil aparezca en el directorio, lo revisa un validador. Cualquier persona puede entrar y buscar a alguien por su área, sus estudios, los idiomas que habla, su país o lo que ha publicado.

## Quiénes lo hicimos

- Jeanella Paredes: el diseño en Figma y el frontend.
- Briana Amores: la base de datos, los datos de prueba y las pruebas.
- Matheus Solano: el backend, las APIs y el manual técnico.

## Con qué lo hicimos

El frontend está en React con Vite y Tailwind, con los componentes ordenados en atoms, molecules, organism y pages. El backend es una API en FastAPI, con un archivo para cada parte (usuarios, perfiles, solicitudes, directorio, áreas y administración). Los datos se guardan en SQLite usando SQLModel.

Cuando alguien inicia sesión, recibe un token que dura 8 horas. Los permisos de cada rol se revisan en el backend, no solo en la pantalla.

## Cómo correrlo

Necesitas Python 3.12 o más y Node.js 20 o más. Si estás en Windows, mejor usa WSL.

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python datos_prueba.py
fastapi dev main.py
```

La API corre en http://localhost:8000 y en http://localhost:8000/docs puedes probar todas las rutas.

### Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Y abres http://localhost:5173.

Si estás en WSL y no se ven los cambios cuando guardas, haz esto una sola vez:

```bash
echo 'export CHOKIDAR_USEPOLLING=true' >> ~/.bashrc
source ~/.bashrc
```

## Usuarios para probar

La contraseña de todos es `Clave1234`.

| Correo | Rol |
|---|---|
| admin@uide.edu.ec | Administrador |
| validador@uide.edu.ec | Validador |
| maria.cevallos@correo.com | Académico |

Hay más académicos cargados. Si quieres dejar la base como al principio, borra `backend/db.sqlite3` y vuelve a correr `python datos_prueba.py`.

## Qué puede hacer cada uno

| Rol | Qué puede hacer |
|---|---|
| Visitante | Buscar en el directorio y ver los perfiles aprobados |
| Académico | Llenar su perfil y mandarlo a revisión |
| Validador | Aprobar, devolver o rechazar las solicitudes |
| Administrador | Manejar usuarios, roles, áreas y perfiles, y ver el registro de actividad |

## Enlaces

- Diseño en Figma: https://www.figma.com/design/YNmkBQ09xFL3JbceN4YCBz
- Video de demostración: (pendiente)
