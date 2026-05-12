/**
 * API Service para conectar Frontend con Backend
 * Ubicación: js/api-service.js
 * 
 * Este archivo contiene funciones para hacer peticiones HTTP 
 * al backend Flask desde el frontend
 */

const API_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('authToken');

/**
 * ==================== FUNCIONES AUXILIARES ====================
 */

// Headers por defecto
function getHeaders(includeAuth = true) {
    const headers = {
        'Content-Type': 'application/json',
    };
    
    if (includeAuth && authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
    }
    
    return headers;
}

// Manejo de errores
async function handleResponse(response) {
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Error en la solicitud');
    }
    return response.json();
}

/**
 * ==================== AUTENTICACIÓN ====================
 */

async function register(userData) {
    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: getHeaders(false),
            body: JSON.stringify(userData)
        });
        
        const data = await handleResponse(response);
        
        if (data.access_token) {
            authToken = data.access_token;
            localStorage.setItem('authToken', authToken);
        }
        
        return data;
    } catch (error) {
        console.error('Error al registrarse:', error);
        throw error;
    }
}

async function login(email, password) {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: getHeaders(false),
            body: JSON.stringify({ email, password })
        });
        
        const data = await handleResponse(response);
        
        if (data.access_token) {
            authToken = data.access_token;
            localStorage.setItem('authToken', authToken);
        }
        
        return data;
    } catch (error) {
        console.error('Error al iniciar sesión:', error);
        throw error;
    }
}

async function getCurrentUser() {
    try {
        const response = await fetch(`${API_URL}/auth/me`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener usuario:', error);
        throw error;
    }
}

function logout() {
    authToken = null;
    localStorage.removeItem('authToken');
}

/**
 * ==================== PRODUCTOS ====================
 */

async function getProducts(filters = {}) {
    try {
        const params = new URLSearchParams(filters);
        const response = await fetch(`${API_URL}/products?${params}`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener productos:', error);
        throw error;
    }
}

async function getProduct(productId) {
    try {
        const response = await fetch(`${API_URL}/products/${productId}`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener producto:', error);
        throw error;
    }
}

async function createProduct(productData) {
    try {
        const response = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(productData)
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al crear producto:', error);
        throw error;
    }
}

async function updateProduct(productId, productData) {
    try {
        const response = await fetch(`${API_URL}/products/${productId}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(productData)
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al actualizar producto:', error);
        throw error;
    }
}

async function deleteProduct(productId) {
    try {
        const response = await fetch(`${API_URL}/products/${productId}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al eliminar producto:', error);
        throw error;
    }
}

/**
 * ==================== ALQUILERES ====================
 */

async function getRentals(filters = {}) {
    try {
        const params = new URLSearchParams(filters);
        const response = await fetch(`${API_URL}/rentals?${params}`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener alquileres:', error);
        throw error;
    }
}

async function getRental(rentalId) {
    try {
        const response = await fetch(`${API_URL}/rentals/${rentalId}`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener alquiler:', error);
        throw error;
    }
}

async function createRental(rentalData) {
    try {
        const response = await fetch(`${API_URL}/rentals`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(rentalData)
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al crear alquiler:', error);
        throw error;
    }
}

async function returnRental(rentalId) {
    try {
        const response = await fetch(`${API_URL}/rentals/${rentalId}/return`, {
            method: 'POST',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al devolver alquiler:', error);
        throw error;
    }
}

async function cancelRental(rentalId) {
    try {
        const response = await fetch(`${API_URL}/rentals/${rentalId}/cancel`, {
            method: 'POST',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al cancelar alquiler:', error);
        throw error;
    }
}

/**
 * ==================== VENTAS ====================
 */

async function getSales(filters = {}) {
    try {
        const params = new URLSearchParams(filters);
        const response = await fetch(`${API_URL}/sales?${params}`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener ventas:', error);
        throw error;
    }
}

async function getSale(saleId) {
    try {
        const response = await fetch(`${API_URL}/sales/${saleId}`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener venta:', error);
        throw error;
    }
}

async function createSale(saleData) {
    try {
        const response = await fetch(`${API_URL}/sales`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(saleData)
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al crear venta:', error);
        throw error;
    }
}

async function getSalesStats() {
    try {
        const response = await fetch(`${API_URL}/sales/stats`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        throw error;
    }
}

/**
 * ==================== TICKETS ====================
 */

async function getTickets(filters = {}) {
    try {
        const params = new URLSearchParams(filters);
        const response = await fetch(`${API_URL}/tickets?${params}`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener tickets:', error);
        throw error;
    }
}

async function getTicket(ticketId) {
    try {
        const response = await fetch(`${API_URL}/tickets/${ticketId}`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener ticket:', error);
        throw error;
    }
}

async function getTicketByNumber(ticketNumber) {
    try {
        const response = await fetch(`${API_URL}/tickets/${ticketNumber}/by-number`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener ticket:', error);
        throw error;
    }
}

async function getTicketsStats() {
    try {
        const response = await fetch(`${API_URL}/tickets/stats`, {
            method: 'GET',
            headers: getHeaders()
        });
        
        return await handleResponse(response);
    } catch (error) {
        console.error('Error al obtener estadísticas de tickets:', error);
        throw error;
    }
}

/**
 * ==================== EJEMPLOS DE USO ====================
 */

/*
// 1. REGISTRO
const user = await register({
    username: 'juan123',
    email: 'juan@example.com',
    password: 'contraseña123',
    full_name: 'Juan Pérez',
    role: 'client'
});
console.log('Usuario registrado:', user);

// 2. LOGIN
const session = await login('juan@example.com', 'contraseña123');
console.log('Sesión iniciada:', session);

// 3. OBTENER PRODUCTOS
const products = await getProducts({ category: 'Futbol', type: 'rental' });
console.log('Productos:', products);

// 4. CREAR ALQUILER
const rental = await createRental({
    product_id: 'prod-001',
    start_date: '2026-05-01T10:00:00',
    end_date: '2026-05-05T18:00:00',
    notes: 'Recoger en sucursal'
});
console.log('Alquiler creado:', rental);

// 5. OBTENER TICKETS
const tickets = await getTickets({ page: 1, per_page: 10 });
console.log('Tickets:', tickets);

// 6. LOGOUT
logout();
*/
