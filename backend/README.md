# Backend SportRent - Flask API

## 📋 Requisitos

- Python 3.8+
- MySQL 5.7+
- pip

## 🚀 Instalación

### 1. Crear Base de Datos MySQL

Abre MySQL Workbench o usa la línea de comandos:

```sql
CREATE DATABASE sportrent_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Instalar dependencias

```bash
cd backend
pip install -r requirements.txt
```

### 3. Configurar variables de entorno

Edita el archivo `.env` según tu configuración:

```env
DATABASE_URL=mysql+pymysql://root:password@localhost/sportrent
JWT_SECRET_KEY=tu-secreto-seguro-aqui
```

### 4. Ejecutar la aplicación

```bash
python run.py
```

La API estará disponible en `http://localhost:5000`

---

## 📚 Documentación de Endpoints

### Autenticación

#### Registrar usuario
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "usuario123",
  "email": "usuario@example.com",
  "password": "contraseña123",
  "full_name": "Juan Pérez",
  "role": "client",  // 'client' o 'admin'
  "phone": "+54 11 1234 5678",
  "address": "Calle 123"
}

Response: 201
{
  "message": "Usuario creado exitosamente",
  "user": {...},
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "contraseña123"
}

Response: 200
{
  "message": "Ingreso exitoso",
  "user": {...},
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Obtener usuario actual
```
GET /api/auth/me
Authorization: Bearer {token}

Response: 200
{
  "id": "uuid",
  "username": "usuario123",
  "email": "usuario@example.com",
  "full_name": "Juan Pérez",
  "role": "client"
}
```

#### Actualizar perfil
```
PUT /api/auth/update
Authorization: Bearer {token}
Content-Type: application/json

{
  "full_name": "Juan Carlos Pérez",
  "phone": "+54 11 9999 8888",
  "address": "Avenida 456"
}

Response: 200
```

#### Cambiar contraseña
```
POST /api/auth/change-password
Authorization: Bearer {token}
Content-Type: application/json

{
  "old_password": "contraseña123",
  "new_password": "nueva_contraseña456"
}

Response: 200
```

---

### Productos

#### Obtener todos los productos
```
GET /api/products?category=Futbol&type=rental&status=available&page=1&per_page=10
Authorization: Bearer {token}

Response: 200
{
  "total": 50,
  "pages": 5,
  "current_page": 1,
  "products": [...]
}
```

#### Obtener producto específico
```
GET /api/products/{product_id}
Authorization: Bearer {token}

Response: 200
{...product...}
```

#### Crear producto (solo admin)
```
POST /api/products
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Balón Profesional",
  "description": "Balón de futbol profesional",
  "category": "Futbol",
  "product_type": "both",
  "rental_price": 15,
  "sale_price": 120,
  "image_url": "https://...",
  "stock": 10
}

Response: 201
```

#### Actualizar producto (solo admin)
```
PUT /api/products/{product_id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Balón Profesional Match",
  "stock": 5
}

Response: 200
```

#### Eliminar producto (solo admin)
```
DELETE /api/products/{product_id}
Authorization: Bearer {token}

Response: 200
```

#### Obtener categorías
```
GET /api/products/categories

Response: 200
{
  "categories": ["Futbol", "Baloncesto", "Tenis", "Gimnasio", "Ciclismo"]
}
```

---

### Alquileres

#### Obtener alquileres
```
GET /api/rentals?page=1&per_page=10
Authorization: Bearer {token}

Response: 200
{
  "total": 15,
  "pages": 2,
  "current_page": 1,
  "rentals": [...]
}
```

#### Obtener alquiler específico
```
GET /api/rentals/{rental_id}
Authorization: Bearer {token}

Response: 200
{...rental...}
```

#### Crear alquiler
```
POST /api/rentals
Authorization: Bearer {token}
Content-Type: application/json

{
  "product_id": "uuid",
  "start_date": "2026-05-01T10:00:00",
  "end_date": "2026-05-05T18:00:00",
  "notes": "Recoger en sucursal principal"
}

Response: 201
{
  "message": "Alquiler creado exitosamente",
  "rental": {...},
  "ticket": {...}
}
```

#### Devolver alquiler
```
POST /api/rentals/{rental_id}/return
Authorization: Bearer {token}

Response: 200
```

#### Cancelar alquiler
```
POST /api/rentals/{rental_id}/cancel
Authorization: Bearer {token}

Response: 200
```

---

### Ventas

#### Obtener ventas
```
GET /api/sales?page=1&per_page=10
Authorization: Bearer {token}

Response: 200
{
  "total": 30,
  "pages": 3,
  "current_page": 1,
  "sales": [...]
}
```

#### Crear venta
```
POST /api/sales
Authorization: Bearer {token}
Content-Type: application/json

{
  "product_id": "uuid",
  "quantity": 2,
  "payment_method": "credit_card"
}

Response: 201
{
  "message": "Venta creada exitosamente",
  "sale": {...},
  "ticket": {...}
}
```

#### Cancelar venta
```
POST /api/sales/{sale_id}/cancel
Authorization: Bearer {token}

Response: 200
```

#### Estadísticas de ventas (solo admin)
```
GET /api/sales/stats
Authorization: Bearer {token}

Response: 200
{
  "total_sales": 50,
  "total_revenue": 5000,
  "completed_sales": 48,
  "cancelled_sales": 2
}
```

---

### Tickets

#### Obtener tickets
```
GET /api/tickets?page=1&per_page=10
Authorization: Bearer {token}

Response: 200
{
  "total": 80,
  "pages": 8,
  "current_page": 1,
  "tickets": [...]
}
```

#### Obtener ticket por número
```
GET /api/tickets/{ticket_number}/by-number
Authorization: Bearer {token}

Response: 200
{...ticket...}
```

#### Actualizar ticket (solo admin)
```
PUT /api/tickets/{ticket_id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "completed",
  "details": {...}
}

Response: 200
```

#### Estadísticas de tickets (solo admin)
```
GET /api/tickets/stats
Authorization: Bearer {token}

Response: 200
{
  "total_tickets": 100,
  "active_tickets": 45,
  "completed_tickets": 50,
  "cancelled_tickets": 5,
  "total_amount": 12500
}
```

---

## 🔐 Autenticación

Todos los endpoints protegidos requieren:

```
Authorization: Bearer {access_token}
```

---

## ⚙️ Estructura del Proyecto

```
backend/
├── app/
│   ├── __init__.py
│   ├── models.py
│   └── routes/
│       ├── __init__.py
│       ├── auth.py
│       ├── products.py
│       ├── rentals.py
│       ├── sales.py
│       └── tickets.py
├── migrations/
├── config.py
├── run.py
├── requirements.txt
├── .env
└── README.md
```

---

## 📝 Notas

- La base de datos se crea automáticamente al ejecutar la aplicación
- Los tokens JWT expiran en 24 horas
- Las contraseñas se hashean automáticamente con Werkzeug
- Los tickets se generan automáticamente con cada alquiler o venta

---

## 🐛 Troubleshooting

### Error: "No module named 'app'"
```bash
pip install -r requirements.txt
```

### Error: "Access denied for user 'root'@'localhost'"
Verifica la contraseña en el archivo `.env`

### Error: "Cannot find database"
Asegúrate de crear la base de datos MySQL primero

---

## 📧 Soporte

Para más información contactar: contacto@sportrent.com
