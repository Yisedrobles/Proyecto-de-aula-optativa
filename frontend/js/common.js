// ==================== SHARED DATA & UTILITIES ====================

const state = {
    currentUser: null,
    selectedRole: 'client',
    products: [
        { id: 1, name: "Balón Profesional FIFA", category: "Fútbol", type: "both", rentPrice: 60000, salePrice: 480000, status: "available", img: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1400&q=82" },
        { id: 2, name: "Balón NBA Official", category: "Baloncesto", type: "both", rentPrice: 72000, salePrice: 600000, status: "available", img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1400&q=82" },
        { id: 3, name: "Raqueta Carbon Pro", category: "Tenis", type: "rental", rentPrice: 100000, salePrice: 0, status: "rented", img: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1400&q=82" },
        { id: 4, name: "Set Mancuernas 20kg", category: "Gimnasio", type: "both", rentPrice: 40000, salePrice: 320000, status: "available", img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1400&q=82" },
        { id: 5, name: "Bicicleta MTB X-Treme", category: "Ciclismo", type: "rental", rentPrice: 180000, salePrice: 0, status: "available", img: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=1400&q=82" },
        { id: 6, name: "Guantes de Boxeo Pro", category: "Gimnasio", type: "sale", rentPrice: 0, salePrice: 260000, status: "available", img: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1400&q=82" },
        { id: 7, name: "Portería Profesional", category: "Fútbol", type: "rental", rentPrice: 140000, salePrice: 0, status: "available", img: "https://images.unsplash.com/photo-1552667466-07770ae110d0?auto=format&fit=crop&w=1400&q=82" },
        { id: 8, name: "Red de Tenis Oficial", category: "Tenis", type: "sale", rentPrice: 0, salePrice: 720000, status: "available", img: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&w=1400&q=82" },
        { id: 9, name: "Camiseta Fútbol Pro", category: "Fútbol", type: "sale", rentPrice: 0, salePrice: 180000, status: "available", img: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1400&q=82" },
        { id: 10, name: "Zapatillas Running", category: "Gimnasio", type: "sale", rentPrice: 0, salePrice: 380000, status: "available", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=82" }
    ],
    rentals: [
        { id: 101, product: "Raqueta Carbon Pro", client: "Carlos Ruiz", start: "2024-01-15", end: "2024-01-20", status: "active", type: "rental" },
        { id: 102, product: "Balón NBA Official", client: "Ana Gómez", start: "2024-01-16", end: "2024-01-18", status: "pending", type: "rental" }
    ],
    sales: [
        { id: 201, product: "Guantes de Boxeo Pro", client: "Luis Martínez", email: "luis@email.com", date: "2024-01-14", status: "completed", amount: 65, type: "sale" },
        { id: 202, product: "Red de Tenis Oficial", client: "María Fernández", email: "maria@email.com", date: "2024-01-13", status: "completed", amount: 180, type: "sale" }
    ],
    tickets: [
        {
            id: 'TK-001',
            type: 'rental',
            product: 'Raqueta Carbon Pro',
            client: 'Carlos Ruiz',
            email: 'carlos@email.com',
            date: '2024-01-15',
            details: { start: '2024-01-15', end: '2024-01-20', pricePerDay: 100000, total: 500000, docId: '12345678' },
            status: 'active',
            createdAt: '2024-01-15'
        }
    ]
};

const ROUTES = {
    landing: '/',
    auth: '/auth',
    client: '/client',
    admin: '/admin'
};

function formatCOP(value) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        maximumFractionDigits: 0
    }).format(Number(value) || 0);
}

// Input validation helpers
function setupNameInputValidation(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.addEventListener('input', function(e) {
        this.value = this.value.replace(/[^a-zA-Záéíóúñ\s]/g, '');
    });
}

function setupPhoneInputValidation(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9\+\s\-()]/g, '');
    });
}

function setupNumberInputValidation(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9]/g, '');
    });
}

function normalizeProductFromApi(product) {
    return {
        id: product.id,
        name: product.name,
        category: product.category,
        type: product.product_type,
        rentPrice: Number(product.rental_price || 0),
        salePrice: Number(product.sale_price || 0),
        status: product.status || 'available',
        img: product.image_url || 'https://placehold.co/900x700/121212/ffe600?text=Producto'
    };
}

function normalizeRentalFromApi(rental) {
    return {
        id: rental.id,
        type: 'rental',
        product: rental.product_name || `Producto #${rental.product_id}`,
        client: rental.client_name || `Usuario #${rental.user_id}`,
        start: rental.start_date,
        end: rental.end_date,
        status: rental.status,
        pricePerDay: Number(rental.price_per_day || 0),
        amount: Number(rental.total || 0)
    };
}

function normalizeSaleFromApi(sale) {
    return {
        id: sale.id,
        type: 'sale',
        product: sale.product_name || `Producto #${sale.product_id}`,
        client: sale.client_name || `Usuario #${sale.user_id}`,
        email: '',
        date: sale.created_at,
        status: sale.status,
        amount: Number(sale.total || 0)
    };
}

function normalizeTicketFromApi(ticket) {
    return {
        dbId: ticket.id,
        id: ticket.code || `TK-${ticket.id}`,
        type: ticket.ticket_type,
        product: ticket.product_name || (ticket.ticket_type === 'rental' ? 'Alquiler' : 'Venta'),
        client: ticket.client_name || `Usuario #${ticket.user_id}`,
        email: '',
        date: ticket.created_at,
        details: {
            total: Number(ticket.total || 0)
        },
        status: ticket.status,
        createdAt: ticket.created_at
    };
}

async function syncProductsFromBackend() {
    if (typeof apiGetProducts !== 'function') {
        return;
    }

    const response = await apiGetProducts({ per_page: 200 });
    const apiProducts = Array.isArray(response?.products) ? response.products : [];

    if (apiProducts.length > 0) {
        state.products = apiProducts.map(normalizeProductFromApi);
    }
}

async function syncOrdersAndTicketsFromBackend() {
    if (typeof apiGetRentals !== 'function' || typeof apiGetSales !== 'function' || typeof apiGetTickets !== 'function') {
        return;
    }

    const rentalsResponse = await apiGetRentals({ per_page: 200 });
    const salesResponse = await apiGetSales({ per_page: 200 });
    const ticketsResponse = await apiGetTickets({ per_page: 300 });

    const rentals = Array.isArray(rentalsResponse?.rentals) ? rentalsResponse.rentals : [];
    const sales = Array.isArray(salesResponse?.sales) ? salesResponse.sales : [];
    const tickets = Array.isArray(ticketsResponse?.tickets) ? ticketsResponse.tickets : [];

    state.rentals = rentals.map(normalizeRentalFromApi);
    state.sales = sales.map(normalizeSaleFromApi);
    state.tickets = tickets.map(normalizeTicketFromApi);
}

async function syncAllFromBackend() {
    await syncProductsFromBackend();
    await syncOrdersAndTicketsFromBackend();
}

function getCurrentPage() {
    return document.body?.dataset?.page || '';
}

function navigateTo(routeKey, query = '') {
    const target = ROUTES[routeKey] || routeKey;
    window.location.href = `${target}${query}`;
}

// ==================== AUTH FUNCTIONS ====================
function openAuthView(tab = 'login') {
    const landingView = document.getElementById('landing-view');
    const loginView = document.getElementById('login-view');

    if (landingView && loginView) {
        landingView.classList.add('hidden');
        loginView.classList.remove('hidden');
        switchAuthTab(tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    navigateTo('auth', `?tab=${encodeURIComponent(tab)}`);
}

function backToLanding() {
    const loginView = document.getElementById('login-view');
    const landingView = document.getElementById('landing-view');

    if (loginView && landingView) {
        loginView.classList.add('hidden');
        landingView.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    navigateTo('landing');
}

function switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
    });
    const activeTab = document.querySelector(`.auth-tab[data-tab="${tab}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
        activeTab.setAttribute('aria-selected', 'true');
    }
    
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (!loginForm || !registerForm) {
        return;
    }

    if(tab === 'login') {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    } else {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
    }
}

function selectRole(role, element) {
    state.selectedRole = role;
    document.querySelectorAll('.role-option').forEach(r => r.classList.remove('active'));
    if (element) {
        element.classList.add('active');
    }
    
    const emailInput = document.getElementById('login-email');
    if (!emailInput) {
        return;
    }
    if(role === 'admin') {
        emailInput.placeholder = 'admin@sportrent.com';
    } else {
        emailInput.placeholder = 'ejemplo@correo.com';
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value.toLowerCase().trim();
    const password = document.getElementById('login-password')?.value || '';

    try {
        if (typeof apiLogin === 'function') {
            const result = await apiLogin(email, password);
            const role = result?.user?.role || state.selectedRole || 'client';
            state.currentUser = role;
            localStorage.setItem('sportrent_role', role);
            localStorage.setItem('sportrent_user_name', result?.user?.name || '');
            showNotification('Inicio de sesión exitoso.', 'success');
        } else {
            state.currentUser = (email.includes('admin') || state.selectedRole === 'admin') ? 'admin' : 'client';
            localStorage.setItem('sportrent_role', state.currentUser);
        }
    } catch (error) {
        showNotification(error.message || 'No se pudo iniciar sesión.', 'error');
        return;
    }

    if (getCurrentPage() === 'auth' || !document.getElementById('client-dashboard')) {
        navigateTo(state.currentUser === 'admin' ? 'admin' : 'client');
        return;
    }
    
    await initializeApp();
}

async function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.toLowerCase().trim();
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;
    const role = state.selectedRole === 'admin' ? 'admin' : 'client';

    if (password !== confirm) {
        showNotification('Las contraseñas no coinciden.', 'error');
        return;
    }
    if (password.length < 6) {
        showNotification('La contraseña debe tener al menos 6 caracteres.', 'error');
        return;
    }

    try {
        if (typeof apiRegister === 'function') {
            await apiRegister({
                name,
                email,
                password,
                role
            });
        }

        showNotification('Registro exitoso. Por favor inicia sesión.', 'success');
    } catch (error) {
        showNotification(error.message || 'No se pudo registrar el usuario.', 'error');
        return;
    }

    switchAuthTab('login');
    const loginEmail = document.getElementById('login-email');
    if (loginEmail) {
        loginEmail.value = email;
    }
}

function handleForgot(e) {
    e.preventDefault();
    showNotification('✅ Se ha enviado un enlace de recuperación a tu correo.', 'success');
    closeModal('forgot-modal');
}

function logout() {
    if (typeof apiLogout === 'function') {
        apiLogout();
    }
    localStorage.removeItem('sportrent_role');
    localStorage.removeItem('sportrent_user_name');
    state.currentUser = null;

    if (getCurrentPage()) {
        navigateTo('landing');
        return;
    }

    document.getElementById('client-dashboard')?.classList.add('hidden');
    document.getElementById('admin-dashboard')?.classList.add('hidden');
    document.getElementById('login-view')?.classList.add('hidden');
    document.getElementById('landing-view')?.classList.remove('hidden');
    document.getElementById('login-form')?.reset();
    selectRole('client', document.querySelector('.role-option:first-child'));
}

// ==================== APP INITIALIZATION ====================
async function initializeApp() {
    const page = getCurrentPage();

    if (page === 'admin') {
        state.currentUser = 'admin';
        try {
            await syncAllFromBackend();
        } catch (_) {
            showNotification('Usando catálogo local (backend no disponible).', 'error');
        }
        document.getElementById('admin-dashboard')?.classList.remove('hidden');
        document.getElementById('admin-name').innerText = 'Administrador';
        document.getElementById('admin-avatar').innerText = 'A';
        if (typeof renderAdminNavigation === 'function') renderAdminNavigation();
        if (typeof loadAdminPage === 'function') loadAdminPage('dashboard');
        showNotification('¡Bienvenido Administrador!', 'success');
        return;
        return;
    }

    if (page === 'client') {
        state.currentUser = 'client';
        try {
            await syncAllFromBackend();
        } catch (_) {
            showNotification('Usando catálogo local (backend no disponible).', 'error');
        }
        document.getElementById('client-dashboard')?.classList.remove('hidden');
        document.getElementById('client-name').innerText = localStorage.getItem('sportrent_user_name') || 'Cliente';
        document.getElementById('client-avatar').innerText = 'C';
        if (typeof renderClientNavigation === 'function') renderClientNavigation();
        if (typeof loadClientPage === 'function') loadClientPage('home');
        showNotification('¡Bienvenido Cliente!', 'success');
        return;
        return;
    }

    document.getElementById('landing-view')?.classList.add('hidden');
    document.getElementById('login-view')?.classList.add('hidden');
    
    if(state.currentUser === 'admin') {
        document.getElementById('admin-dashboard')?.classList.remove('hidden');
        document.getElementById('admin-name').innerText = 'Administrador';
        document.getElementById('admin-avatar').innerText = 'A';
        if (typeof renderAdminNavigation === 'function') renderAdminNavigation();
        if (typeof loadAdminPage === 'function') loadAdminPage('dashboard');
    } else {
        document.getElementById('client-dashboard')?.classList.remove('hidden');
        document.getElementById('client-name').innerText = 'Cliente Demo';
        document.getElementById('client-avatar').innerText = 'C';
        if (typeof renderClientNavigation === 'function') renderClientNavigation();
        if (typeof loadClientPage === 'function') loadClientPage('home');
    }
    
    showNotification(`¡Bienvenido ${state.currentUser === 'admin' ? 'Administrador' : 'Cliente'}!`, 'success');
}

// ==================== MODAL FUNCTIONS ====================
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
        return;
    }
    modal.classList.remove('hidden');
    const firstInput = modal.querySelector('input:not([type="hidden"]):not([readonly]), select, textarea');
    if (firstInput) setTimeout(() => firstInput.focus(), 100);
}

function closeModal(modalId) {
    document.getElementById(modalId)?.classList.add('hidden');
}

// ==================== UTILITY FUNCTIONS ====================
function handleProductImageError(imgElement) {
    const label = imgElement.dataset.fallback || 'Producto';
    imgElement.onerror = null;
    imgElement.src = `https://placehold.co/900x700/121212/ffe600?text=${encodeURIComponent(label)}`;
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.borderColor = type === 'success' ? 'var(--accent)' : 'var(--danger)';
    notification.innerHTML = `
        <i class="ri-${type === 'success' ? 'check-line' : 'error-warning-line'}" 
           style="color: var(${type === 'success' ? '--accent' : '--danger'}); font-size: 1.2rem;"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== TICKET SYSTEM ====================
function generateTicket(orderId, orderType, options = {}) {
    const { openModal = true, notify = true } = options;
    const existingTicket = state.tickets.find(t => t.sourceOrderId === orderId && t.sourceOrderType === orderType);
    if (existingTicket) {
        if (notify) {
            showNotification(`ℹ️ Ya existe el ticket ${existingTicket.id} para esta operación.`, 'success');
        }
        if (openModal) {
            viewTicket(existingTicket.id);
        }
        return existingTicket;
    }

    let ticket;
    const ticketId = 'TK-' + String(state.tickets.length + 1).padStart(3, '0');
    const now = new Date().toISOString().split('T')[0];

    if (orderType === 'rental') {
        const rental = state.rentals.find(r => r.id === orderId);
        if (!rental) return;
        const product = state.products.find(p => p.name === rental.product);
        const days = Math.ceil((new Date(rental.end) - new Date(rental.start)) / (1000*60*60*24));
        const pricePerDay = product ? product.rentPrice : 0;
        ticket = {
            id: ticketId,
            type: 'rental',
            sourceOrderId: orderId,
            sourceOrderType: orderType,
            product: rental.product,
            client: rental.client,
            email: '',
            date: rental.start,
            details: { start: rental.start, end: rental.end, pricePerDay, total: days * pricePerDay, docId: rental.docId || '' },
            status: rental.status,
            createdAt: now
        };
    } else {
        const sale = state.sales.find(s => s.id === orderId);
        if (!sale) return;
        ticket = {
            id: ticketId,
            type: 'sale',
            sourceOrderId: orderId,
            sourceOrderType: orderType,
            product: sale.product,
            client: sale.client,
            email: sale.email,
            date: sale.date,
            details: { total: sale.amount },
            status: sale.status,
            createdAt: now
        };
    }

    state.tickets.push(ticket);
    if (notify) {
        showNotification(`✅ Ticket ${ticketId} generado para ${ticket.client}`, 'success');
    }
    if (openModal) {
        viewTicket(ticketId);
    }
    return ticket;
}

function viewTicket(ticketId) {
    const ticket = state.tickets.find(t => t.id === ticketId);
    if (!ticket) return;

    const isRental = ticket.type === 'rental';
    const statusLabel = ticket.status === 'active' ? 'Activo' : ticket.status === 'completed' ? 'Completado' : 'Pendiente';
    const statusClass = ticket.status === 'active' ? 'status-active' : ticket.status === 'completed' ? 'status-completed' : 'status-pending';

    const content = document.getElementById('ticket-modal-body');
    content.innerHTML = `
        <div class="ticket-card">
            <div class="ticket-header">
                <div class="ticket-brand">SPORT<span>RENT</span></div>
                <div class="ticket-id">${ticket.id}</div>
            </div>
            <div class="ticket-type-badge ${isRental ? 'badge-rental' : 'badge-sale'}">
                <i class="${isRental ? 'ri-time-line' : 'ri-shopping-bag-line'}"></i>
                ${isRental ? 'ALQUILER' : 'COMPRA'}
            </div>
            <div class="ticket-separator"><hr class="dashed-line"></div>
            <div class="ticket-body">
                <div class="ticket-grid">
                    <div class="ticket-field ticket-field--full">
                        <span class="ticket-label">Producto</span>
                        <span class="ticket-value">${ticket.product}</span>
                    </div>
                    <div class="ticket-field">
                        <span class="ticket-label">Cliente</span>
                        <span class="ticket-value">${ticket.client}</span>
                    </div>
                    ${ticket.email ? `
                    <div class="ticket-field">
                        <span class="ticket-label">Email</span>
                        <span class="ticket-value">${ticket.email}</span>
                    </div>` : ''}
                    <div class="ticket-field ticket-field--status ticket-field--full">
                        <span class="ticket-label">Estado</span>
                        <span class="status-badge ${statusClass}">${statusLabel}</span>
                    </div>
                </div>
                ${isRental ? `
                <div class="ticket-section">
                    <div class="ticket-section-title">Detalle de alquiler</div>
                    <div class="ticket-grid">
                        <div class="ticket-field">
                            <span class="ticket-label">Fecha Inicio</span>
                            <span class="ticket-value">${ticket.details.start}</span>
                        </div>
                        <div class="ticket-field">
                            <span class="ticket-label">Fecha Fin</span>
                            <span class="ticket-value">${ticket.details.end}</span>
                        </div>
                        <div class="ticket-field ticket-field--full">
                            <span class="ticket-label">Precio por día</span>
                            <span class="ticket-value text-accent">${formatCOP(ticket.details.pricePerDay)}</span>
                        </div>
                    </div>
                </div>` : ''}
            </div>
            <div class="ticket-separator"><hr class="dashed-line"></div>
            <div class="ticket-footer">
                <div class="ticket-total">
                    <span>TOTAL</span>
                    <span class="ticket-total-amount">${formatCOP(ticket.details.total)}</span>
                </div>
                <div class="ticket-date">Emitido: ${ticket.createdAt}</div>
            </div>
            <div class="ticket-barcode">
                <div class="barcode-lines"></div>
                <span>${ticket.id} • SPORTRENT</span>
            </div>
        </div>
    `;
    showModal('ticket-modal');
}

// ==================== BOOTSTRAP ====================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m => {
            closeModal(m.id);
        });
    }
});

document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if(e.target === overlay) {
            closeModal(e.target.id);
        }
    });
});

function bootstrapPage() {
    const page = getCurrentPage();

    if (page === 'auth') {
        const tab = new URLSearchParams(window.location.search).get('tab');
        switchAuthTab(tab === 'register' ? 'register' : 'login');
        const activeRoleButton = document.querySelector('.role-option.active') || document.querySelector('.role-option');
        if (activeRoleButton) {
            selectRole('client', activeRoleButton);
        }
        
        // Setup input validation for auth fields
        setupNameInputValidation('reg-name');
        
        return;
    }

    if (page === 'client' || page === 'admin') {
        initializeApp();
    }
}

document.addEventListener('DOMContentLoaded', bootstrapPage);
