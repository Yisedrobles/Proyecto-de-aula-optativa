// ==================== CLIENT-SPECIFIC FUNCTIONS ====================

// ==================== CLIENT NAVIGATION ====================
function renderClientNavigation() {
    const menu = document.getElementById('client-nav-menu');
    const items = [
        { id: 'home', icon: 'ri-home-line', label: 'Inicio' },
        { id: 'rentals', icon: 'ri-time-line', label: 'Alquileres' },
        { id: 'sales', icon: 'ri-store-line', label: 'Ventas' },
        { id: 'my-orders', icon: 'ri-shopping-bag-line', label: 'Mis Pedidos' },
        { id: 'my-tickets', icon: 'ri-ticket-2-line', label: 'Mis Tickets' },
        { id: 'profile', icon: 'ri-user-line', label: 'Perfil' }
    ];

    menu.innerHTML = items.map((item, index) => `
        <li class="nav-item">
            <button class="nav-link ${index === 0 ? 'active' : ''}" 
               title="${item.label}" aria-label="${item.label}"
               onclick="loadClientPage('${item.id}', this)">
                <i class="${item.icon}"></i>
                <span>${item.label}</span>
            </button>
        </li>
    `).join('');
}

function loadClientPage(pageId, element = null) {
    if(element) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        element.classList.add('active');
    }

    const content = document.getElementById('client-main-content');
    content.innerHTML = '';

    switch(pageId) {
        case 'home': renderClientHome(content); break;
        case 'rentals': renderRentalsCatalog(content); break;
        case 'sales': renderSalesCatalog(content); break;
        case 'my-orders': renderMyOrders(content); break;
        case 'my-tickets': renderClientTickets(content); break;
        case 'profile': renderProfile(content); break;
    }
}

// ==================== CLIENT VIEWS ====================
function renderClientHome(container) {
    container.innerHTML = `
        <div class="hero-section">
            <h1>Domina tu <span>Deporte</span></h1>
            <p>
                Alquila o compra el mejor equipamiento deportivo profesional. 
                Calidad garantizada y entrega a domicilio.
            </p>
            <div class="flex gap-4 justify-center">
                <button class="btn btn-primary" onclick="loadClientPage('rentals')">
                    <i class="ri-time-line"></i> Ver Alquileres
                </button>
                <button class="btn btn-outline" onclick="loadClientPage('sales')">
                    <i class="ri-store-line"></i> Ver Ventas
                </button>
            </div>
        </div>

        <div class="section-tabs">
            <button class="section-tab active" onclick="switchHomeTab('featured', this)">Destacados</button>
            <button class="section-tab" onclick="switchHomeTab('new', this)">Nuevos</button>
            <button class="section-tab" onclick="switchHomeTab('popular', this)">Populares</button>
        </div>

        <div class="page-header">
            <h2 class="page-title">Productos Destacados</h2>
            <button class="text-accent" onclick="loadClientPage('rentals')" style="background:none;border:none;cursor:pointer;font-family:inherit;font-size:inherit;">
                Ver todos <i class="ri-arrow-right-line"></i>
            </button>
        </div>

        <div class="product-grid">
            ${state.products.slice(0, 4).map(p => renderProductCard(p, 'home')).join('')}
        </div>
    `;
}

function switchHomeTab(tab, btn) {
    document.querySelectorAll('.section-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

function renderRentalsCatalog(container) {
    container.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Catálogo de Alquileres</h2>
            <div class="search-box">
                <input type="text" placeholder="Buscar producto..." aria-label="Buscar producto en alquileres" oninput="filterProducts(this.value, 'rental')">
                <i class="ri-search-line" style="color: var(--text-muted);"></i>
            </div>
        </div>

        <div class="category-filters" id="rental-filters">
            <button class="filter-btn active" onclick="filterByCategory('all', this, 'rental')">Todos</button>
            <button class="filter-btn" onclick="filterByCategory('Fútbol', this, 'rental')">Fútbol</button>
            <button class="filter-btn" onclick="filterByCategory('Baloncesto', this, 'rental')">Baloncesto</button>
            <button class="filter-btn" onclick="filterByCategory('Tenis', this, 'rental')">Tenis</button>
            <button class="filter-btn" onclick="filterByCategory('Gimnasio', this, 'rental')">Gimnasio</button>
            <button class="filter-btn" onclick="filterByCategory('Ciclismo', this, 'rental')">Ciclismo</button>
        </div>

        <div class="product-grid" id="rental-grid">
            ${state.products.filter(p => p.type === 'rental' || p.type === 'both').map(p => renderProductCard(p, 'rental')).join('')}
        </div>
    `;
}

function renderSalesCatalog(container) {
    container.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Tienda - Productos en Venta</h2>
            <div class="search-box">
                <input type="text" placeholder="Buscar producto..." aria-label="Buscar producto en ventas" oninput="filterProducts(this.value, 'sale')">
                <i class="ri-search-line" style="color: var(--text-muted);"></i>
            </div>
        </div>

        <div class="category-filters" id="sale-filters">
            <button class="filter-btn active" onclick="filterByCategory('all', this, 'sale')">Todos</button>
            <button class="filter-btn" onclick="filterByCategory('Fútbol', this, 'sale')">Fútbol</button>
            <button class="filter-btn" onclick="filterByCategory('Baloncesto', this, 'sale')">Baloncesto</button>
            <button class="filter-btn" onclick="filterByCategory('Tenis', this, 'sale')">Tenis</button>
            <button class="filter-btn" onclick="filterByCategory('Gimnasio', this, 'sale')">Gimnasio</button>
            <button class="filter-btn" onclick="filterByCategory('Ciclismo', this, 'sale')">Ciclismo</button>
        </div>

        <div class="product-grid" id="sale-grid">
            ${state.products.filter(p => p.type === 'sale' || p.type === 'both').map(p => renderProductCard(p, 'sale')).join('')}
        </div>
    `;
}

function renderProductCard(p, view) {
    const isRental = p.type === 'rental' || p.type === 'both';
    const isSale = p.type === 'sale' || p.type === 'both';
    const isAvailable = p.status === 'available';
    
    let badgeHtml = '';
    if(p.type === 'rental') badgeHtml = '<div class="product-badges"><span class="product-badge badge-rental"><i class="ri-time-line"></i> Alquiler</span></div>';
    else if(p.type === 'sale') badgeHtml = '<div class="product-badges"><span class="product-badge badge-sale"><i class="ri-store-line"></i> Venta</span></div>';
    else badgeHtml = '<div class="product-badges"><span class="product-badge badge-rental"><i class="ri-time-line"></i> Alquiler</span><span class="product-badge badge-sale"><i class="ri-store-line"></i> Venta</span></div>';

    const statusClass = isAvailable ? 'status-available' : 'status-unavailable';
    const statusText = isAvailable ? 'Disponible' : 'No Disponible';
    
    let priceHtml = '';
    let actionsHtml = '';
    
    if(view === 'home' || view === 'rental') {
        if(isRental) {
            priceHtml = `<span class="product-price">${formatCOP(p.rentPrice)} <span>/ día</span></span>`;
            actionsHtml = `
                <button class="btn btn-outline"><i class="ri-heart-line"></i></button>
                <button class="btn btn-primary ${isAvailable ? '' : 'btn-disabled'}" 
                        ${isAvailable ? `onclick="openRentalModal(${p.id})"` : 'disabled'}>
                    ${isAvailable ? 'Alquilar' : 'No Disponible'}
                </button>
            `;
        } else if (view === 'home' && isSale) {
            priceHtml = `<span class="product-price">${formatCOP(p.salePrice)} <span>/ unidad</span></span>`;
            actionsHtml = `
                <button class="btn btn-outline"><i class="ri-heart-line"></i></button>
                <button class="btn btn-success ${isAvailable ? '' : 'btn-disabled'}" 
                        ${isAvailable ? `onclick="openPurchaseModal(${p.id})"` : 'disabled'}>
                    ${isAvailable ? 'Comprar' : 'Agotado'}
                </button>
            `;
        }
    }
    
    if(view === 'sale') {
        if(isSale) {
            priceHtml = `<span class="product-price">${formatCOP(p.salePrice)} <span>/ unidad</span></span>`;
            actionsHtml = `
                <button class="btn btn-outline"><i class="ri-heart-line"></i></button>
                <button class="btn btn-success ${isAvailable ? '' : 'btn-disabled'}" 
                        ${isAvailable ? `onclick="openPurchaseModal(${p.id})"` : 'disabled'}>
                    ${isAvailable ? 'Comprar' : 'Agotado'}
                </button>
            `;
        }
    }

    return `
        <div class="product-card">
            <div class="product-card-inner">
                <div class="product-img-wrapper">
                    ${badgeHtml}
                    <span class="product-status ${statusClass}">${statusText}</span>
                    <img src="${p.img}" alt="${p.name}" class="product-img" loading="lazy" data-fallback="${p.name}" onerror="handleProductImageError(this)">
                </div>
                <div class="ticket-separator"><hr class="dashed-line"></div>
                <div class="product-info">
                    <span class="product-category">${p.category}</span>
                    <h3 class="product-name">${p.name}</h3>
                    ${priceHtml}
                    <div class="product-actions">
                        ${actionsHtml}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function filterByCategory(category, btn, type) {
    document.querySelectorAll(`#${type}-filters .filter-btn`).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const grid = document.getElementById(`${type}-grid`);
    let filtered = state.products.filter(p => p.type === type || p.type === 'both');
    
    if(category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }
    
    grid.innerHTML = filtered.map(p => renderProductCard(p, type)).join('');
}

function filterProducts(query, type) {
    const grid = document.getElementById(`${type}-grid`);
    let filtered = state.products.filter(p => p.type === type || p.type === 'both');
    
    if(query) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    }
    
    grid.innerHTML = filtered.map(p => renderProductCard(p, type)).join('');
}

function renderMyOrders(container) {
    container.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Mis Pedidos</h2>
        </div>
        
        <div class="section-tabs">
            <button class="section-tab active" onclick="switchOrderTab('rentals', this)">Alquileres</button>
            <button class="section-tab" onclick="switchOrderTab('purchases', this)">Compras</button>
        </div>

        <div id="orders-content">
            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Fecha Inicio</th>
                            <th>Fecha Devolución</th>
                            <th>Estado</th>
                            <th>Precio</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.rentals.length > 0 ? state.rentals.map(r => {
                            const product = state.products.find(p => p.name === r.product);
                            const price = product ? product.rentPrice : 0;
                            return `
                                <tr>
                                    <td class="font-bold">${r.product}</td>
                                    <td>${r.start}</td>
                                    <td>${r.end}</td>
                                    <td>
                                        <span class="status-badge status-${r.status === 'active' ? 'active' : 'pending'}">
                                            ${r.status}
                                        </span>
                                    </td>
                                    <td class="text-accent">${formatCOP(price)}/día</td>
                                </tr>
                            `;
                        }).join('') : `
                            <tr>
                                <td colspan="5" class="text-center text-muted" style="padding: 3rem;">
                                    No tienes alquileres activos
                                </td>
                            </tr>
                        `}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function switchOrderTab(tab, btn) {
    document.querySelectorAll('.section-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

function renderProfile(container) {
    container.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Mi Perfil</h2>
        </div>
        <div style="max-width: 600px;">
            <div class="hero-section" style="text-align: left;">
                <div class="flex items-center gap-4" style="margin-bottom: 2rem;">
                    <div class="avatar" style="width: 80px; height: 80px; font-size: 2rem;">C</div>
                    <div>
                        <h3 style="font-size: 1.5rem; margin-bottom: 0.25rem;">Cliente Demo</h3>
                        <p class="text-muted">cliente@ejemplo.com</p>
                    </div>
                </div>
                <form onsubmit="event.preventDefault(); showNotification('✅ Perfil actualizado', 'success');">
                    <div class="input-group">
                        <label for="profile-name">Nombre Completo</label>
                        <input type="text" id="profile-name" class="form-input" value="Cliente Demo">
                    </div>
                    <div class="input-group">
                        <label for="profile-email">Correo Electrónico</label>
                        <input type="email" id="profile-email" class="form-input" value="cliente@ejemplo.com">
                    </div>
                    <div class="input-group">
                        <label for="profile-phone">Teléfono</label>
                        <input type="tel" id="profile-phone" class="form-input" placeholder="+54 9 11 1234 5678">
                    </div>
                    <div class="input-group">
                        <label for="profile-address">Dirección</label>
                        <input type="text" id="profile-address" class="form-input" placeholder="Calle, Número, Ciudad">
                    </div>
                    <button type="submit" class="btn btn-primary">
                        <i class="ri-save-line"></i> Guardar Cambios
                    </button>
                </form>
            </div>
        </div>
    `;
}

function renderClientTickets(container) {
    container.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Mis Tickets</h2>
        </div>
        ${state.tickets.length > 0 ? `
        <div class="tickets-grid">
            ${state.tickets.map(t => {
                const isRental = t.type === 'rental';
                const statusLabel = t.status === 'active' ? 'Activo' : t.status === 'completed' ? 'Completado' : 'Pendiente';
                const statusClass = t.status === 'active' ? 'status-active' : t.status === 'completed' ? 'status-completed' : 'status-pending';
                return `
                <div class="ticket-card-mini" onclick="viewTicket('${t.id}')">
                    <div class="ticket-card-mini-header">
                        <span class="ticket-mini-id">${t.id}</span>
                        <span class="status-badge ${statusClass}">${statusLabel}</span>
                    </div>
                    <div class="ticket-mini-separator"><hr class="dashed-line"></div>
                    <div class="ticket-mini-body">
                        <div class="ticket-mini-type ${isRental ? 'badge-rental' : 'badge-sale'}">
                            <i class="${isRental ? 'ri-time-line' : 'ri-shopping-bag-line'}"></i>
                            ${isRental ? 'Alquiler' : 'Compra'}
                        </div>
                        <h4>${t.product}</h4>
                        <p class="text-muted text-sm">${t.client}</p>
                        <div class="ticket-mini-footer">
                            <span class="text-muted text-sm">${t.createdAt}</span>
                            <span class="font-bold text-accent">${formatCOP(t.details.total)}</span>
                        </div>
                    </div>
                </div>`;
            }).join('')}
        </div>` : `
        <div class="hero-section" style="padding: 4rem 2rem;">
            <i class="ri-ticket-2-line" style="font-size: 3rem; color: var(--accent); margin-bottom: 1rem; display: block;"></i>
            <h3 style="margin-bottom: 0.5rem;">No tienes tickets aún</h3>
            <p class="text-muted">Tus tickets de alquileres y compras aparecerán aquí.</p>
        </div>`}
    `;
}

// ==================== CLIENT RENTAL & PURCHASE MODALS ====================
function openRentalModal(id) {
    const product = state.products.find(p => p.id === id);
    document.querySelector('#rental-modal form').reset();
    document.getElementById('rent-product-id').value = id;
    document.getElementById('rent-product-name').value = product.name;
    
    // Setup input validation
    setupNameInputValidation('rent-client-name');
    setupNumberInputValidation('rent-doc-id');
    
    showModal('rental-modal');
}

async function handleRentSubmit(e) {
    e.preventDefault();
    const startDate = document.getElementById('rent-start').value;
    const endDate = document.getElementById('rent-end').value;
    if (new Date(endDate) <= new Date(startDate)) {
        showNotification('La fecha de devolución debe ser posterior a la de alquiler.', 'error');
        return;
    }
    const productId = parseInt(document.getElementById('rent-product-id').value, 10);

    try {
        const result = await apiCreateRental({
            product_id: productId,
            start_date: startDate,
            end_date: endDate
        });

        await syncAllFromBackend();
        closeModal('rental-modal');

        const ticketCode = result?.ticket?.code || result?.ticket?.id || 'N/A';
        showNotification(`✅ ¡Alquiler confirmado! Ticket ${ticketCode} generado.`, 'success');
        refreshViews();
        const ticketNavButton = document.querySelector('#client-nav-menu button[onclick*="my-tickets"]');
        loadClientPage('my-tickets', ticketNavButton || null);
    } catch (error) {
        showNotification(error.message || 'No se pudo crear el alquiler.', 'error');
    }
}

function openPurchaseModal(id) {
    const product = state.products.find(p => p.id === id);
    document.querySelector('#purchase-modal form').reset();
    document.getElementById('purchase-product-id').value = id;
    document.getElementById('purchase-product-name').value = product.name;
    
    // Setup input validation
    setupNameInputValidation('purchase-name');
    setupPhoneInputValidation('purchase-phone');
    
    showModal('purchase-modal');
}

async function handlePurchaseSubmit(e) {
    e.preventDefault();
    const productId = parseInt(document.getElementById('purchase-product-id').value, 10);

    try {
        const result = await apiCreateSale({
            product_id: productId,
            quantity: 1
        });

        await syncAllFromBackend();
        closeModal('purchase-modal');

        const ticketCode = result?.ticket?.code || result?.ticket?.id || 'N/A';
        showNotification(`✅ ¡Compra realizada! Ticket ${ticketCode} generado.`, 'success');
        refreshViews();
        const ticketNavButton = document.querySelector('#client-nav-menu button[onclick*="my-tickets"]');
        loadClientPage('my-tickets', ticketNavButton || null);
    } catch (error) {
        showNotification(error.message || 'No se pudo completar la compra.', 'error');
    }
}

function refreshViews() {
    const rentalGrid = document.getElementById('rental-grid');
    const saleGrid = document.getElementById('sale-grid');
    
    if(rentalGrid) {
        const filtered = state.products.filter(p => p.type === 'rental' || p.type === 'both');
        rentalGrid.innerHTML = filtered.map(p => renderProductCard(p, 'rental')).join('');
    }
    
    if(saleGrid) {
        const filtered = state.products.filter(p => p.type === 'sale' || p.type === 'both');
        saleGrid.innerHTML = filtered.map(p => renderProductCard(p, 'sale')).join('');
    }
}
