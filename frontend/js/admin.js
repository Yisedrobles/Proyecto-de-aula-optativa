// ==================== ADMIN PAGE FUNCTIONS ====================

// ==================== ADMIN NAVIGATION ====================
function renderAdminNavigation() {
    const menu = document.getElementById('admin-nav-menu');
    const items = [
        { id: 'dashboard', icon: 'ri-dashboard-line', label: 'Dashboard' },
        { id: 'products', icon: 'ri-box-3-line', label: 'Productos' },
        { id: 'rentals', icon: 'ri-time-line', label: 'Alquileres' },
        { id: 'sales', icon: 'ri-store-line', label: 'Ventas' },
        { id: 'tickets', icon: 'ri-ticket-2-line', label: 'Tickets' },
        { id: 'reports', icon: 'ri-file-chart-line', label: 'Reportes' }
    ];

    menu.innerHTML = items.map((item, index) => `
        <li class="nav-item">
            <button class="nav-link ${index === 0 ? 'active' : ''}" 
               title="${item.label}" aria-label="${item.label}"
               onclick="loadAdminPage('${item.id}', this)">
                <i class="${item.icon}"></i>
                <span>${item.label}</span>
            </button>
        </li>
    `).join('');
}

function loadAdminPage(pageId, element = null) {
    if(element) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        element.classList.add('active');
    }

    const content = document.getElementById('admin-main-content');
    content.innerHTML = '';

    switch(pageId) {
        case 'dashboard': renderAdminDashboard(content); break;
        case 'products': renderAdminProducts(content); break;
        case 'rentals': renderAdminRentals(content); break;
        case 'sales': renderAdminSales(content); break;
        case 'tickets': renderAdminTickets(content); break;
        case 'reports': renderAdminReports(content); break;
    }
}

// ==================== ADMIN DASHBOARD ====================
function renderAdminDashboard(container) {
    const totalProducts = state.products.length;
    const available = state.products.filter(p => p.status === 'available').length;
    const activeRentals = state.rentals.filter(r => r.status === 'active').length;
    const totalSales = state.sales.reduce((sum, s) => sum + s.amount, 0);
    const rentalRevenue = state.rentals.length * 20;

    container.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Panel de Control</h2>
            <button class="btn btn-primary" onclick="openProductModal()">
                <i class="ri-add-line"></i> Nuevo Producto
            </button>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon"><i class="ri-money-dollar-circle-line"></i></div>
                <div class="stat-info">
                    <h4>Ingresos por Ventas</h4>
                    <p>${formatCOP(totalSales)}</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="ri-time-line"></i></div>
                <div class="stat-info">
                    <h4>Ingresos por Alquileres</h4>
                    <p>${formatCOP(rentalRevenue)}</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="ri-shopping-bag-3-line"></i></div>
                <div class="stat-info">
                    <h4>Alquileres Activos</h4>
                    <p>${activeRentals}</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="ri-checkbox-circle-line"></i></div>
                <div class="stat-info">
                    <h4>Disponibles</h4>
                    <p>${available}</p>
                </div>
            </div>
        </div>

        <div class="charts-container">
            <div class="chart-card">
                <h3 class="chart-title">Productos por Categoría</h3>
                <div class="bar-chart" id="category-chart"></div>
            </div>
            <div class="chart-card">
                <h3 class="chart-title">Actividad Reciente</h3>
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    ${[...state.rentals.slice(0,2), ...state.sales.slice(0,2)].map(item => `
                        <div class="flex items-center gap-2">
                            <div class="stat-icon" style="width: 40px; height: 40px; font-size: 1rem;">
                                <i class="${item.type === 'rental' ? 'ri-time-line' : 'ri-store-line'}"></i>
                            </div>
                            <div>
                                <div class="font-bold text-sm">${item.client || item.product}</div>
                                <div class="text-muted text-sm">${item.product}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>

        <div class="table-container">
            <div class="table-header">
                <h3 class="font-bold">Últimos Alquileres</h3>
            </div>
            <table class="data-table">
                <thead>
                    <tr><th>ID</th><th>Cliente</th><th>Producto</th><th>Estado</th><th>Fecha Fin</th><th>Acción</th></tr>
                </thead>
                <tbody>
                    ${state.rentals.map(r => `
                        <tr>
                            <td>#${r.id}</td>
                            <td>${r.client}</td>
                            <td>${r.product}</td>
                            <td><span class="status-badge status-${r.status === 'active' ? 'active' : 'pending'}">${r.status}</span></td>
                            <td>${r.end}</td>
                            <td>
                                ${r.status === 'active' 
                                    ? `<button class="btn btn-sm btn-primary" onclick="returnProduct(${r.id})">Devolver</button>` 
                                    : '-'}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;

    renderCategoryChart();
}

function renderCategoryChart() {
    const categories = [
        { key: 'Fútbol', label: 'Fútbol' },
        { key: 'Baloncesto', label: 'Basket' },
        { key: 'Tenis', label: 'Tenis' },
        { key: 'Gimnasio', label: 'Gym' },
        { key: 'Ciclismo', label: 'Bici' }
    ];
    const values = categories.map(cat => 
        state.products.filter(p => p.category === cat.key).length
    );
    const maxVal = Math.max(...values, 1);

    const html = categories.map((cat, i) => {
        const height = (values[i] / maxVal) * 150;
        return `
            <div class="bar-group">
                <div class="bar" style="height: ${height}px;">
                    <span class="bar-value">${values[i]}</span>
                </div>
                <span class="bar-label">${cat.label}</span>
            </div>
        `;
    }).join('');

    document.getElementById('category-chart').innerHTML = html;
}

// ==================== ADMIN PRODUCTS ====================
function renderAdminProducts(container) {
    container.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Gestión de Productos</h2>
            <button class="btn btn-primary" onclick="openProductModal()">
                <i class="ri-add-line"></i> Agregar Producto
            </button>
        </div>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Categoría</th>
                        <th>Tipo</th>
                        <th>Precio</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    ${state.products.map(p => `
                        <tr>
                            <td>
                                <div class="flex items-center gap-2">
                                    <img src="${p.img}" alt="${p.name}" loading="lazy" data-fallback="${p.name}" onerror="handleProductImageError(this)" style="width: 50px; height: 50px; border-radius: 8px; object-fit: cover;">
                                    <span class="font-bold">${p.name}</span>
                                </div>
                            </td>
                            <td>${p.category}</td>
                            <td>
                                <span class="status-badge ${p.type === 'sale' ? 'status-completed' : 'status-active'}">
                                    ${p.type === 'rental' ? 'Alquiler' : p.type === 'sale' ? 'Venta' : 'Ambos'}
                                </span>
                            </td>
                            <td>
                                ${p.type === 'rental' || p.type === 'both' ? `<span class="text-accent">${formatCOP(p.rentPrice)}/día</span>` : ''}
                                ${p.type === 'both' ? ' | ' : ''}
                                ${p.type === 'sale' || p.type === 'both' ? `<span class="text-success">${formatCOP(p.salePrice)}</span>` : ''}
                            </td>
                            <td>
                                <span class="status-badge ${p.status === 'available' ? 'status-active' : 'status-pending'}">
                                    ${p.status}
                                </span>
                            </td>
                            <td>
                                <button class="btn btn-sm btn-outline" style="margin-right: 0.5rem;" onclick="editProduct(${p.id})">
                                    <i class="ri-pencil-line"></i>
                                </button>
                                <button class="btn btn-sm btn-danger" onclick="deleteProduct(${p.id})">
                                    <i class="ri-delete-bin-line"></i>
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// ==================== ADMIN RENTALS ====================
function renderAdminRentals(container) {
    container.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Gestión de Alquileres</h2>
        </div>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr><th>ID</th><th>Cliente</th><th>Producto</th><th>Fechas</th><th>Estado</th><th>Acciones</th></tr>
                </thead>
                <tbody>
                    ${state.rentals.map(r => `
                        <tr>
                            <td>#${r.id}</td>
                            <td>${r.client}</td>
                            <td>${r.product}</td>
                            <td>${r.start} → ${r.end}</td>
                            <td><span class="status-badge status-${r.status === 'active' ? 'active' : 'pending'}">${r.status}</span></td>
                            <td>
                                <div class="flex gap-2">
                                    ${r.status === 'active' 
                                        ? `<button class="btn btn-sm btn-primary" onclick="returnProduct(${r.id})">Devolver</button>` 
                                        : ''}
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// ==================== ADMIN SALES ====================
function renderAdminSales(container) {
    container.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Gestión de Ventas</h2>
        </div>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr><th>ID</th><th>Cliente</th><th>Producto</th><th>Email</th><th>Fecha</th><th>Monto</th><th>Estado</th><th>Acciones</th></tr>
                </thead>
                <tbody>
                    ${state.sales.map(s => `
                        <tr>
                            <td>#${s.id}</td>
                            <td>${s.client}</td>
                            <td>${s.product}</td>
                            <td>${s.email}</td>
                            <td>${s.date}</td>
                            <td class="text-success">${formatCOP(s.amount)}</td>
                            <td><span class="status-badge status-completed">${s.status}</span></td>
                            <td>
                                <button class="btn btn-sm btn-outline" onclick="loadAdminPage('tickets')" title="Ver tickets">
                                    <i class="ri-ticket-2-line"></i>
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// ==================== ADMIN REPORTS ====================
function renderAdminReports(container) {
    const totalRevenue = state.sales.reduce((sum, s) => sum + s.amount, 0) + (state.rentals.length * 20);
    const totalOrders = state.rentals.length + state.sales.length;
    
    container.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Reportes y Estadísticas</h2>
        </div>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon"><i class="ri-calendar-line"></i></div>
                <div class="stat-info">
                    <h4>Total Pedidos</h4>
                    <p>${totalOrders}</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="ri-money-dollar-circle-line"></i></div>
                <div class="stat-info">
                    <h4>Ingresos Totales</h4>
                    <p>${formatCOP(totalRevenue)}</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="ri-percent-line"></i></div>
                <div class="stat-info">
                    <h4>Tasa de Ocupación</h4>
                    <p>${Math.round((state.products.filter(p => p.status === 'rented').length / state.products.length) * 100)}%</p>
                </div>
            </div>
        </div>
        <div class="chart-card">
            <h3 class="chart-title">Rendimiento Mensual</h3>
            <div class="bar-chart">
                ${['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'].map((month, i) => {
                    const value = Math.floor(Math.random() * 30) + 10;
                    const height = (value / 30) * 150;
                    return `
                        <div class="bar-group">
                            <div class="bar" style="height: ${height}px;">
                                <span class="bar-value">${value}</span>
                            </div>
                            <span class="bar-label">${month}</span>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

// ==================== PRODUCT MODAL ====================
function openProductModal(id = null) {
    if(id) {
        const product = state.products.find(p => p.id === id);
        document.getElementById('prod-id').value = product.id;
        document.getElementById('prod-name').value = product.name;
        document.getElementById('prod-cat').value = product.category;
        document.getElementById('prod-type').value = product.type;
        document.getElementById('prod-rent-price').value = product.rentPrice;
        document.getElementById('prod-sale-price').value = product.salePrice;
        document.getElementById('prod-img').value = product.img;
        document.getElementById('product-modal-title').innerHTML = '<span class="modal-icon"><i class="ri-box-3-line"></i></span> Editar Producto';
    } else {
        document.getElementById('product-modal').querySelector('form').reset();
        document.getElementById('prod-id').value = '';
        document.getElementById('product-modal-title').innerHTML = '<span class="modal-icon"><i class="ri-box-3-line"></i></span> Nuevo Producto';
    }
    
    // Setup input validation
    setupNameInputValidation('prod-name');
    
    showModal('product-modal');
}

async function handleProductSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('prod-id').value;
    const name = document.getElementById('prod-name').value.trim();
    const category = document.getElementById('prod-cat').value;
    const type = document.getElementById('prod-type').value;
    const rentPrice = document.getElementById('prod-rent-price').value;
    const salePrice = document.getElementById('prod-sale-price').value;
    const img = document.getElementById('prod-img').value.trim();

    const payload = {
        name,
        category,
        product_type: type,
        rental_price: parseFloat(rentPrice) || 0,
        sale_price: parseFloat(salePrice) || 0,
        image_url: img,
        stock: 1
    };

    if (!payload.name) {
        showNotification('El nombre del producto es obligatorio.', 'error');
        return;
    }

    if (!payload.image_url) {
        showNotification('La URL de imagen es obligatoria.', 'error');
        return;
    }

    if (payload.product_type === 'rental' && payload.rental_price <= 0) {
        showNotification('El precio de alquiler debe ser mayor a 0.', 'error');
        return;
    }

    if (payload.product_type === 'sale' && payload.sale_price <= 0) {
        showNotification('El precio de venta debe ser mayor a 0.', 'error');
        return;
    }

    if (payload.product_type === 'both' && payload.rental_price <= 0 && payload.sale_price <= 0) {
        showNotification('Debes ingresar al menos un precio válido.', 'error');
        return;
    }

    try {
        if (id) {
            await apiUpdateProduct(id, payload);
        } else {
            await apiCreateProduct(payload);
        }

        await syncAllFromBackend();
        closeModal('product-modal');
        showNotification('✅ Producto guardado exitosamente', 'success');
        renderAdminProducts(document.getElementById('admin-main-content'));
    } catch (error) {
        showNotification(error.message || 'No se pudo guardar el producto.', 'error');
    }
}

function editProduct(id) {
    openProductModal(id);
}

async function deleteProduct(id) {
    if(confirm('¿Estás seguro de que deseas eliminar este producto?')) {
        try {
            await apiDeleteProduct(id);
            await syncAllFromBackend();
            showNotification('✅ Producto eliminado', 'success');
            renderAdminProducts(document.getElementById('admin-main-content'));
        } catch (error) {
            showNotification(error.message || 'No se pudo eliminar el producto.', 'error');
        }
    }
}

async function returnProduct(rentalId) {
    try {
        await apiReturnRental(rentalId);
        await syncAllFromBackend();
        showNotification('✅ Producto devuelto correctamente', 'success');
        renderAdminDashboard(document.getElementById('admin-main-content'));
    } catch (error) {
        showNotification(error.message || 'No se pudo registrar la devolución.', 'error');
    }
}

// ==================== ADMIN TICKETS ====================
function renderAdminTickets(container) {
    container.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Gestión de Tickets</h2>
            <div style="display:flex; align-items:center; gap:0.75rem;">
                <span class="text-muted text-sm">Generados automáticamente por compras y alquileres</span>
                <button class="btn btn-primary btn-sm" onclick="openTicketForm()" title="Crear Ticket">
                    <i class="ri-add-line"></i> Crear Ticket
                </button>
            </div>
        </div>
        ${state.tickets.length > 0 ? `
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr><th>Ticket</th><th>Tipo</th><th>Cliente</th><th>Producto</th><th>Total</th><th>Fecha</th><th>Estado</th><th>Acciones</th></tr>
                </thead>
                <tbody>
                    ${state.tickets.map(t => {
                        const statusLabel = t.status === 'active' ? 'Activo' : t.status === 'completed' ? 'Completado' : 'Pendiente';
                        const statusClass = t.status === 'active' ? 'status-active' : t.status === 'completed' ? 'status-completed' : 'status-pending';
                        return `
                        <tr>
                            <td class="font-bold text-accent">${t.id}</td>
                            <td><span class="status-badge ${t.type === 'rental' ? 'status-active' : 'status-completed'}">${t.type === 'rental' ? 'Alquiler' : 'Venta'}</span></td>
                            <td>${t.client}</td>
                            <td>${t.product}</td>
                            <td class="font-bold">${formatCOP(t.details.total)}</td>
                            <td>${t.createdAt}</td>
                            <td><span class="status-badge ${statusClass}">${statusLabel}</span></td>
                            <td>
                                <div class="flex gap-2">
                                    <button class="btn btn-sm btn-primary" onclick="viewTicket('${t.id}')" title="Ver Ticket">
                                        <i class="ri-eye-line"></i>
                                    </button>
                                    <button class="btn btn-sm btn-outline" onclick="openTicketForm('${t.id}')" title="Editar Ticket">
                                        <i class="ri-edit-line"></i>
                                    </button>
                                    <button class="btn btn-sm btn-danger" onclick="deleteTicket('${t.id}')" title="Eliminar Ticket">
                                        <i class="ri-delete-bin-line"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>`;
                    }).join('')}
                </tbody>
            </table>
        </div>` : `
        <div class="hero-section" style="padding: 4rem 2rem;">
            <i class="ri-ticket-2-line" style="font-size: 3rem; color: var(--accent); margin-bottom: 1rem; display: block;"></i>
            <h3 style="margin-bottom: 0.5rem;">No hay tickets generados</h3>
            <p class="text-muted">Los tickets aparecen automáticamente cuando se registra una compra o alquiler.</p>
        </div>`}
    `;
}

function openTicketForm(ticketId) {
    const isEdit = !!ticketId;
    document.getElementById('ticket-form-title-text').textContent = isEdit ? 'Editar Ticket' : 'Crear Ticket';
    document.getElementById('ticket-form-btn-text').textContent = isEdit ? 'Guardar Cambios' : 'Crear Ticket';

    const form = document.querySelector('#ticket-form-modal form');
    form.reset();

    if (isEdit) {
        const t = state.tickets.find(tk => tk.id === ticketId);
        if (!t) return;
        document.getElementById('ticket-edit-id').value = t.id;
        document.getElementById('ticket-type').value = t.type;
        document.getElementById('ticket-status').value = t.status;
        document.getElementById('ticket-client').value = t.client;
        document.getElementById('ticket-email').value = t.email || '';
        document.getElementById('ticket-product').value = t.product;
        document.getElementById('ticket-total').value = t.details.total;
        if (t.type === 'rental') {
            document.getElementById('ticket-start').value = t.details.start || '';
            document.getElementById('ticket-end').value = t.details.end || '';
            document.getElementById('ticket-price-day').value = t.details.pricePerDay || '';
        }
    } else {
        document.getElementById('ticket-edit-id').value = '';
    }

    // Setup input validation
    setupNameInputValidation('ticket-client');

    toggleTicketFields();
    showModal('ticket-form-modal');
}

function toggleTicketFields() {
    const type = document.getElementById('ticket-type').value;
    const rentalFields = document.getElementById('ticket-rental-fields');
    rentalFields.style.display = type === 'rental' ? 'block' : 'none';
}

async function handleTicketSubmit(e) {
    e.preventDefault();
    const editId = document.getElementById('ticket-edit-id').value;
    const ticketType = document.getElementById('ticket-type').value;
    const status = document.getElementById('ticket-status').value;
    const email = document.getElementById('ticket-email').value.trim();
    const total = parseFloat(document.getElementById('ticket-total').value) || 0;

    if (!editId) {
        try {
            await apiCreateTicket({
                ticket_type: ticketType,
                status,
                total,
                client_email: email || undefined
            });
            await syncAllFromBackend();
            closeModal('ticket-form-modal');
            showNotification('✅ Ticket creado correctamente', 'success');
            renderAdminTickets(document.getElementById('admin-main-content'));
        } catch (error) {
            showNotification(error.message || 'No se pudo crear el ticket.', 'error');
        }
        return;
    }

    const ticket = state.tickets.find(t => t.id === editId);
    if (!ticket || !ticket.dbId) {
        showNotification('Ticket inválido para actualización.', 'error');
        return;
    }

    try {
        await apiUpdateTicket(ticket.dbId, { status });
        await syncAllFromBackend();
        closeModal('ticket-form-modal');
        showNotification(`✅ Ticket ${editId} actualizado correctamente`, 'success');
        renderAdminTickets(document.getElementById('admin-main-content'));
    } catch (error) {
        showNotification(error.message || 'No se pudo actualizar el ticket.', 'error');
    }
}

async function deleteTicket(ticketId) {
    const ticket = state.tickets.find(t => t.id === ticketId);
    if (!ticket || !ticket.dbId) return;

    if (!confirm(`¿Eliminar ticket ${ticketId}?`)) {
        return;
    }

    try {
        await apiDeleteTicket(ticket.dbId);
        await syncAllFromBackend();
        showNotification(`🗑️ Ticket ${ticketId} eliminado`, 'success');
        renderAdminTickets(document.getElementById('admin-main-content'));
    } catch (error) {
        showNotification(error.message || 'No se pudo eliminar el ticket.', 'error');
    }
}
