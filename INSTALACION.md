# 🚀 Guía Completa: Instalación y Ejecución del Proyecto SportRent

## Estructura del Proyecto

```
1234567/
├── frontend/
│   ├── html/
│   │   ├── landing.html
│   │   ├── auth.html
│   │   ├── client.html
│   │   ├── admin.html
│   │   └── index.html (redirecciona a landing)
│   ├── css/
│   │   ├── common.css (estilos compartidos)
│   │   ├── landing.css
│   │   ├── auth.css
│   │   ├── client.css
│   │   ├── admin.css
│   │   └── index.css
│   └── js/
│       ├── common.js (lógica compartida)
│       ├── landing.js
│       ├── auth.js
│       ├── client.js
│       ├── admin.js
│       └── index.js
│
└── backend/
    ├── app/
    │   ├── __init__.py (inicializar Flask)
    │   ├── models.py (modelos de BD: User, Product, Rental, Sale, Ticket)
    │   └── routes/
    │       ├── __init__.py
    │       ├── auth.py (login, registro)
    │       ├── products.py (CRUD de productos)
    │       ├── rentals.py (gestión de alquileres)
    │       ├── sales.py (gestión de ventas)
    │       └── tickets.py (gestión de tickets)
    ├── migrations/
    ├── config.py (configuración de Flask)
    ├── run.py (punto de entrada)
    ├── requirements.txt (dependencias)
    ├── .env (variables de entorno)
    ├── schema.sql (crear BD)
    ├── README.md (documentación API)
    └── api-service-example.js (ejemplo de conexión)
```

---

## 📋 Paso a Paso: Instalación

### Paso 1: Verificar Requisitos

Asegúrate de tener instalado:
- **Python 3.8+** - [Descargar](https://www.python.org/downloads/)
- **MySQL 5.7+** - [Descargar](https://dev.mysql.com/downloads/mysql/)
- **MySQL Workbench** - [Descargar](https://dev.mysql.com/downloads/workbench/)
- **Git** (opcional) - [Descargar](https://git-scm.com/)

Verifica las versiones:
```bash
python --version
mysql --version
```

---

### Paso 2: Configurar Base de Datos MySQL

#### Opción A: Usando MySQL Workbench (GUI)

1. Abre **MySQL Workbench**
2. Conecta a tu servidor MySQL
3. Crea una nueva conexión si es necesario (usuario: `root`, contraseña: déjala vacía para desarrollo)
4. Abre una nueva pestaña SQL
5. Copia el contenido de `backend/schema.sql`
6. Pega en la pestaña SQL y ejecuta (Ctrl+Enter)

#### Opción B: Usando línea de comandos

```bash
mysql -u root -p < "C:\Users\Yised\Desktop\1234567\backend\schema.sql"
```

Cuando pida contraseña, presiona Enter si no tienes contraseña configurada.

---

### Paso 3: Instalar Dependencias de Python

1. Abre **PowerShell** o **CMD**
2. Navega a la carpeta del backend:

```bash
cd "C:\Users\Yised\Desktop\1234567\backend"
```

3. Instala las dependencias:

```bash
pip install -r requirements.txt
```

Esto instalará:
- Flask (framework web)
- Flask-SQLAlchemy (ORM para BD)
- Flask-CORS (permitir peticiones cross-origin)
- Flask-JWT-Extended (autenticación con tokens)
- PyMySQL (conector para MySQL)
- python-dotenv (manejo de variables de entorno)

---

### Paso 4: Configurar Variables de Entorno

1. Abre el archivo `backend/.env` con cualquier editor
2. Asegúrate de que esté configurado así:

```env
FLASK_ENV=development
DEBUG=True
HOST=0.0.0.0
PORT=5000

DATABASE_URL=mysql+pymysql://root:@localhost/sportrent_db

JWT_SECRET_KEY=tu-secreto-super-seguro-aqui-cambia-en-produccion

CORS_ORIGINS=http://localhost:5000,http://localhost:3000,http://127.0.0.1:5000

APP_NAME=SportRent API
```

**IMPORTANTE**: Si tu MySQL tiene contraseña, cambia la línea:
```env
DATABASE_URL=mysql+pymysql://root:TU_CONTRASEÑA@localhost/sportrent_db
```

---

### Paso 5: Ejecutar el Backend

1. Desde PowerShell, en la carpeta `backend`:

```bash
python run.py
```

Deberías ver algo como:
```
 * Serving Flask app 'app'
 * Environment: development
 * Debug mode: on
 * Running on http://0.0.0.0:5000
```

2. Verifica que funciona: Abre tu navegador y ve a `http://localhost:5000/api/health`

Deberías ver:
```json
{
  "status": "OK",
  "message": "Backend SportRent running"
}
```

---

### Paso 6: Ejecutar el Frontend

1. Abre **File Explorer** o navega a:
```
C:\Users\Yised\Desktop\1234567\frontend\html
```

2. Haz clic derecho en `landing.html` → **Open with** → **Chrome/Firefox**

O desde PowerShell:
```bash
cd "C:\Users\Yised\Desktop\1234567\frontend"
python -m http.server 8000
```

Luego abre: `http://localhost:8000/html/landing.html`

---

## 🧪 Probar la API

### 1. Registrarse

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "juan123",
    "email": "juan@example.com",
    "password": "contraseña123",
    "full_name": "Juan Pérez",
    "role": "client"
  }'
```

Respuesta:
```json
{
  "message": "Usuario creado exitosamente",
  "user": {...},
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

### 2. Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "juan@example.com",
    "password": "contraseña123"
  }'
```

### 3. Obtener Productos

```bash
curl -X GET http://localhost:5000/api/products \
  -H "Authorization: Bearer {token}"
```

---

## 🔗 Conectar Frontend con Backend

1. Copia el archivo `backend/api-service-example.js` a `frontend/js/api-service.js`

2. En los archivos HTML, carga el servicio:

```html
<!-- Al final del body en landing.html -->
<script src="../js/api-service.js"></script>
<script src="../js/common.js"></script>
<script src="../js/landing.js"></script>
```

3. Ahora puedes usar las funciones en tu código:

```javascript
// En landing.js
async function iniciarSesion(email, password) {
    try {
        const result = await login(email, password);
        console.log('Sesión iniciada:', result);
        // Redirigir a dashboard
    } catch (error) {
        console.error('Error:', error);
    }
}
```

---

## 🛠️ Troubleshooting

### Error: "ModuleNotFoundError: No module named 'flask'"

**Solución**: Instala las dependencias:
```bash
pip install -r requirements.txt
```

### Error: "Access denied for user 'root'@'localhost'"

**Solución**: Verifica la contraseña en `.env`:
```env
DATABASE_URL=mysql+pymysql://root:CONTRASEÑA_CORRECTA@localhost/sportrent_db
```

### Error: "Cannot find database 'sportrent_db'"

**Solución**: Ejecuta el script SQL:
```bash
mysql -u root -p < schema.sql
```

### Error CORS: "Access to XMLHttpRequest has been blocked by CORS policy"

**Solución**: El CORS ya está habilitado en `run.py`. Verifica que el frontend y backend están en puertos diferentes:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:8000` (o archivo local)

### La base de datos no se crea automáticamente

**Solución**: Ejecuta manualmente:
```sql
CREATE DATABASE sportrent_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

---

## 📱 URLs Importantes

- **Landing**: `http://localhost:8000/html/landing.html`
- **Login**: `http://localhost:8000/html/auth.html`
- **Cliente**: `http://localhost:8000/html/client.html`
- **Admin**: `http://localhost:8000/html/admin.html`
- **API Backend**: `http://localhost:5000/api`
- **API Health**: `http://localhost:5000/api/health`

---

## 📚 Documentación Adicional

- **API Endpoints**: Ver `backend/README.md`
- **Modelos de BD**: Ver `backend/app/models.py`
- **Ejemplo de conexión**: Ver `backend/api-service-example.js`
- **Script SQL**: Ver `backend/schema.sql`

---

## 🚀 Próximos Pasos

1. ✅ Backend funcionando
2. ✅ Frontend listo
3. ⏭️ Conectar Frontend → Backend
4. ⏭️ Implementar login en el frontend
5. ⏭️ Crear dashboard funcional
6. ⏭️ Deploy a producción

---

## 💡 Tips

- Mantén el backend corriendo en una terminal todo el tiempo
- Abre el DevTools (F12) en el navegador para ver errores
- Usa Postman o Insomnia para probar endpoints sin frontend
- Guarda el token JWT en `localStorage` para mantener sesión

---

## ¿Necesitas ayuda?

Si algo no funciona:
1. Verifica que MySQL está corriendo
2. Verifica que el backend está en puerto 5000
3. Verifica que el frontend está en puerto 8000 u otro diferente
4. Mira los logs en la consola de PowerShell
5. Revisa la sección Troubleshooting arriba

¡Listo! Tu proyecto SportRent está listo para desarrollar 🎉
