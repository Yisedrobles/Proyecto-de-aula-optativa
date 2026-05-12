#!/usr/bin/env python3
import requests
import sys
import json

API = 'http://127.0.0.1:5000/api'
ADMIN_EMAIL = 'admin+test@example.com'
ADMIN_PASS = 'AdminPass123!'
ADMIN_NAME = 'Script Admin'

session = requests.Session()

# Try register
print('Intentando registrar admin...')
r = session.post(f'{API}/auth/register', json={
    'name': ADMIN_NAME,
    'email': ADMIN_EMAIL,
    'password': ADMIN_PASS,
    'role': 'admin'
})

if r.status_code in (200,201):
    print('Registro OK:', r.status_code)
    data = r.json()
    token = data.get('access_token') or data.get('access_token')
else:
    print('Registro response:', r.status_code, r.text)
    print('Intentando login...')
    r2 = session.post(f'{API}/auth/login', json={'email': ADMIN_EMAIL, 'password': ADMIN_PASS})
    if r2.status_code != 200:
        print('Login falló:', r2.status_code, r2.text)
        sys.exit(2)
    data = r2.json()
    token = data.get('access_token') or data.get('access_token')

if not token:
    print('No se obtuvo token, abortando.')
    sys.exit(3)

print('Token obtenido. Creando ticket de prueba...')
headers = {'Authorization': f'Bearer {token}', 'Content-Type': 'application/json'}

payload = {
    'ticket_type': 'sale',
    'status': 'active',
    'client_email': 'cliente@example.com',
    'total': 200,
    'product': 'Producto Venta'
}

r3 = session.post(f'{API}/tickets', json=payload, headers=headers)
print('Crear ticket response:', r3.status_code)
try:
    print(json.dumps(r3.json(), indent=2, ensure_ascii=False))
except Exception:
    print(r3.text)

# Optionally list tickets
print('\nListando tickets (admin)...')
r4 = session.get(f'{API}/tickets?per_page=10', headers=headers)
print('List tickets status:', r4.status_code)
try:
    print(json.dumps(r4.json(), indent=2, ensure_ascii=False))
except Exception:
    print(r4.text)
