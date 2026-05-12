function resolveApiUrl() {
    const customApiUrl = localStorage.getItem('sportrent_api_url');
    if (customApiUrl) {
        return customApiUrl.replace(/\/$/, '');
    }

    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        return `${window.location.origin}/api`;
    }

    return 'http://127.0.0.1:5000/api';
}

const API_URL = resolveApiUrl();
let authToken = localStorage.getItem('authToken');

function isValidJwtFormat(token) {
    return typeof token === 'string' && token.split('.').length === 3;
}

if (!isValidJwtFormat(authToken)) {
    authToken = null;
    localStorage.removeItem('authToken');
}

function apiGetHeaders(includeAuth = true) {
    const headers = {
        'Content-Type': 'application/json'
    };

    if (includeAuth && authToken && isValidJwtFormat(authToken)) {
        headers.Authorization = `Bearer ${authToken}`;
    }

    return headers;
}

async function apiHandleResponse(response) {
    let data = null;

    try {
        data = await response.json();
    } catch (_) {
        data = null;
    }

    if (!response.ok) {
        const message = data?.error || data?.message || `Error HTTP ${response.status}`;

        if (response.status === 401 || response.status === 422) {
            const loweredMessage = String(message).toLowerCase();
            const looksLikeAuthIssue = loweredMessage.includes('token')
                || loweredMessage.includes('jwt')
                || loweredMessage.includes('authorization')
                || loweredMessage.includes('subject')
                || loweredMessage.includes('signature')
                || loweredMessage.includes('expir');

            if (looksLikeAuthIssue) {
                apiLogout();
                throw new Error('Tu sesión expiró o es inválida. Inicia sesión nuevamente.');
            }
        }

        throw new Error(message);
    }

    return data;
}

async function apiRegister(userData) {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: apiGetHeaders(false),
        body: JSON.stringify(userData)
    });

    const data = await apiHandleResponse(response);

    if (data?.access_token) {
        authToken = data.access_token;
        if (isValidJwtFormat(authToken)) {
            localStorage.setItem('authToken', authToken);
        }
    }

    return data;
}

async function apiLogin(email, password) {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: apiGetHeaders(false),
        body: JSON.stringify({ email, password })
    });

    const data = await apiHandleResponse(response);

    if (data?.access_token) {
        authToken = data.access_token;
        if (isValidJwtFormat(authToken)) {
            localStorage.setItem('authToken', authToken);
        }
    }

    return data;
}

async function apiGetCurrentUser() {
    const response = await fetch(`${API_URL}/auth/me`, {
        method: 'GET',
        headers: apiGetHeaders(true)
    });

    return apiHandleResponse(response);
}

function apiLogout() {
    authToken = null;
    localStorage.removeItem('authToken');
}

async function apiGetProducts(filters = {}) {
    const params = new URLSearchParams(filters);
    const query = params.toString();
    const url = query ? `${API_URL}/products?${query}` : `${API_URL}/products`;

    const response = await fetch(url, {
        method: 'GET',
        headers: apiGetHeaders(false)
    });

    return apiHandleResponse(response);
}

async function apiCreateProduct(productData) {
    const response = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: apiGetHeaders(true),
        body: JSON.stringify(productData)
    });

    return apiHandleResponse(response);
}

async function apiUpdateProduct(productId, productData) {
    const response = await fetch(`${API_URL}/products/${productId}`, {
        method: 'PUT',
        headers: apiGetHeaders(true),
        body: JSON.stringify(productData)
    });

    return apiHandleResponse(response);
}

async function apiDeleteProduct(productId) {
    const response = await fetch(`${API_URL}/products/${productId}`, {
        method: 'DELETE',
        headers: apiGetHeaders(true)
    });

    return apiHandleResponse(response);
}

async function apiGetRentals(filters = {}) {
    const params = new URLSearchParams(filters);
    const query = params.toString();
    const url = query ? `${API_URL}/rentals?${query}` : `${API_URL}/rentals`;

    const response = await fetch(url, {
        method: 'GET',
        headers: apiGetHeaders(true)
    });

    return apiHandleResponse(response);
}

async function apiCreateRental(rentalData) {
    const response = await fetch(`${API_URL}/rentals`, {
        method: 'POST',
        headers: apiGetHeaders(true),
        body: JSON.stringify(rentalData)
    });

    return apiHandleResponse(response);
}

async function apiReturnRental(rentalId) {
    const response = await fetch(`${API_URL}/rentals/${rentalId}/return`, {
        method: 'POST',
        headers: apiGetHeaders(true)
    });

    return apiHandleResponse(response);
}

async function apiCancelRental(rentalId) {
    const response = await fetch(`${API_URL}/rentals/${rentalId}/cancel`, {
        method: 'POST',
        headers: apiGetHeaders(true)
    });

    return apiHandleResponse(response);
}

async function apiGetSales(filters = {}) {
    const params = new URLSearchParams(filters);
    const query = params.toString();
    const url = query ? `${API_URL}/sales?${query}` : `${API_URL}/sales`;

    const response = await fetch(url, {
        method: 'GET',
        headers: apiGetHeaders(true)
    });

    return apiHandleResponse(response);
}

async function apiCreateSale(saleData) {
    const response = await fetch(`${API_URL}/sales`, {
        method: 'POST',
        headers: apiGetHeaders(true),
        body: JSON.stringify(saleData)
    });

    return apiHandleResponse(response);
}

async function apiCancelSale(saleId) {
    const response = await fetch(`${API_URL}/sales/${saleId}/cancel`, {
        method: 'POST',
        headers: apiGetHeaders(true)
    });

    return apiHandleResponse(response);
}

async function apiGetTickets(filters = {}) {
    const params = new URLSearchParams(filters);
    const query = params.toString();
    const url = query ? `${API_URL}/tickets?${query}` : `${API_URL}/tickets`;

    const response = await fetch(url, {
        method: 'GET',
        headers: apiGetHeaders(true)
    });

    return apiHandleResponse(response);
}

async function apiCreateTicket(payload) {
    const response = await fetch(`${API_URL}/tickets`, {
        method: 'POST',
        headers: apiGetHeaders(true),
        body: JSON.stringify(payload)
    });

    return apiHandleResponse(response);
}

async function apiUpdateTicket(ticketId, payload) {
    const response = await fetch(`${API_URL}/tickets/${ticketId}`, {
        method: 'PUT',
        headers: apiGetHeaders(true),
        body: JSON.stringify(payload)
    });

    return apiHandleResponse(response);
}

async function apiDeleteTicket(ticketId) {
    const response = await fetch(`${API_URL}/tickets/${ticketId}`, {
        method: 'DELETE',
        headers: apiGetHeaders(true)
    });

    return apiHandleResponse(response);
}
