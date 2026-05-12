
        // ==================== DATA STATE ====================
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
            
            // Update email placeholder based on role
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

        function handleLogin(e) {
            e.preventDefault();
            const email = e.target.querySelector('input[type="email"]').value.toLowerCase();
            
            if(email.includes('admin') || state.selectedRole === 'admin') {
                state.currentUser = 'admin';
            } else {
                state.currentUser = 'client';
            }

            localStorage.setItem('sportrent_role', state.currentUser);

            if (getCurrentPage() === 'auth' || !document.getElementById('client-dashboard')) {
                navigateTo(state.currentUser === 'admin' ? 'admin' : 'client');
                return;
            }
            
            initializeApp();
        }

        function handleRegister(e) {
            e.preventDefault();
            const password = document.getElementById('reg-password').value;
            const confirm = document.getElementById('reg-confirm').value;
            if (password !== confirm) {
                showNotification('Las contraseñas no coinciden.', 'error');
                return;
            }
            if (password.length < 6) {
                showNotification('La contraseña debe tener al menos 6 caracteres.', 'error');
                return;
            }
            showNotification('✅ Registro exitoso. Por favor inicia sesión.', 'success');
            switchAuthTab('login');
        }

        function handleForgot(e) {
            e.preventDefault();
            showNotification('✅ Se ha enviado un enlace de recuperación a tu correo.', 'success');
            closeModal('forgot-modal');
        }

        function logout() {
            localStorage.removeItem('sportrent_role');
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
        function initializeApp() {
            const page = getCurrentPage();

            if (page === 'admin') {
                state.currentUser = 'admin';
                document.getElementById('admin-dashboard')?.classList.remove('hidden');
                document.getElementById('admin-name').innerText = 'Administrador';
                document.getElementById('admin-avatar').innerText = 'A';
                renderAdminNavigation();
                loadAdminPage('dashboard');
                showNotification('¡Bienvenido Administrador!', 'success');
                return;
            }

            if (page === 'client') {
                state.currentUser = 'client';
                document.getElementById('client-dashboard')?.classList.remove('hidden');
                document.getElementById('client-name').innerText = 'Cliente Demo';
                document.getElementById('client-avatar').innerText = 'C';
                renderClientNavigation();
                loadClientPage('home');
                showNotification('¡Bienvenido Cliente!', 'success');
                return;
            }

            document.getElementById('landing-view')?.classList.add('hidden');
            document.getElementById('login-view')?.classList.add('hidden');
            
            if(state.currentUser === 'admin') {
                document.getElementById('admin-dashboard')?.classList.remove('hidden');
                document.getElementById('admin-name').innerText = 'Administrador';
                document.getElementById('admin-avatar').innerText = 'A';
                renderAdminNavigation();
                loadAdminPage('dashboard');
            } else {
                document.getElementById('client-dashboard')?.classList.remove('hidden');
                document.getElementById('client-name').innerText = 'Cliente Demo';
                document.getElementById('client-avatar').innerText = 'C';
                renderClientNavigation();
                loadClientPage('home');
            }
            
            showNotification(`¡Bienvenido ${state.currentUser === 'admin' ? 'Administrador' : 'Cliente'}!`, 'success');
        }

        function filterLandingProducts(type, button) {
            document.querySelectorAll('.landing-tab').forEach(tab => tab.classList.remove('active'));
            button.classList.add('active');

            const cards = document.querySelectorAll('#landing-cards .landing-card');
            cards.forEach(card => {
                const cardType = card.dataset.type;
                const visible = type === 'all' || cardType === type || cardType === 'both';
                card.style.display = visible ? 'block' : 'none';
            });
        }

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
            // In a real app, this would filter products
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
            // In a real app, this would switch between rentals and purchases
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

        // ==================== ADMIN VIEWS ====================
        function renderAdminDashboard(container) {
            const totalProducts = state.products.length;
            const available = state.products.filter(p => p.status === 'available').length;
            const rented = state.products.filter(p => p.status === 'rented').length;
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
                                            <button class="btn btn-sm btn-outline" onclick="generateTicket(${r.id}, 'rental')" title="Generar Ticket">
                                                <i class="ri-ticket-2-line"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }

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
                                        <button class="btn btn-sm btn-outline" onclick="generateTicket(${s.id}, 'sale')" title="Generar Ticket">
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

        // ==================== MODAL FUNCTIONS ====================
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

        function handleRentSubmit(e) {
            e.preventDefault();
            const startDate = document.getElementById('rent-start').value;
            const endDate = document.getElementById('rent-end').value;
            if (new Date(endDate) <= new Date(startDate)) {
                showNotification('La fecha de devolución debe ser posterior a la de alquiler.', 'error');
                return;
            }
            const id = parseInt(document.getElementById('rent-product-id').value);
            const product = state.products.find(p => p.id === id);
            
            product.status = 'rented';
            
            const newRental = {
                id: Math.floor(Math.random() * 10000),
                product: product.name,
                client: document.getElementById('rent-client-name').value,
                docId: document.getElementById('rent-doc-id').value,
                start: document.getElementById('rent-start').value,
                end: document.getElementById('rent-end').value,
                status: 'active',
                type: 'rental'
            };
            state.rentals.unshift(newRental);

            const ticket = generateTicket(newRental.id, 'rental', { openModal: false, notify: false });

            closeModal('rental-modal');
            showNotification(`✅ ¡Alquiler confirmado! Ticket ${ticket.id} generado.`, 'success');
            
            refreshViews();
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

        function handlePurchaseSubmit(e) {
            e.preventDefault();
            const id = parseInt(document.getElementById('purchase-product-id').value);
            const product = state.products.find(p => p.id === id);
            
            const newSale = {
                id: Math.floor(Math.random() * 10000),
                product: product.name,
                client: document.getElementById('purchase-name').value,
                email: document.getElementById('purchase-email').value,
                date: new Date().toISOString().split('T')[0],
                status: 'completed',
                amount: product.salePrice,
                type: 'sale'
            };
            state.sales.unshift(newSale);

            const ticket = generateTicket(newSale.id, 'sale', { openModal: false, notify: false });

            closeModal('purchase-modal');
            showNotification(`✅ ¡Compra realizada! Ticket ${ticket.id} generado.`, 'success');
            
            refreshViews();
        }

        function openProductModal(id = null) {
            const modal = document.getElementById('product-modal');
            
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

        function handleProductSubmit(e) {
            e.preventDefault();
            const id = document.getElementById('prod-id').value;
            const name = document.getElementById('prod-name').value;
            const category = document.getElementById('prod-cat').value;
            const type = document.getElementById('prod-type').value;
            const rentPrice = document.getElementById('prod-rent-price').value;
            const salePrice = document.getElementById('prod-sale-price').value;
            const img = document.getElementById('prod-img').value;

            if(id) {
                const index = state.products.findIndex(p => p.id == id);
                state.products[index] = { 
                    ...state.products[index], 
                    name, 
                    category, 
                    type,
                    rentPrice: parseInt(rentPrice) || 0,
                    salePrice: parseInt(salePrice) || 0,
                    img
                };
            } else {
                const newId = state.products.length > 0 
                    ? Math.max(...state.products.map(p => p.id)) + 1 
                    : 1;
                state.products.push({
                    id: newId,
                    name,
                    category,
                    type,
                    rentPrice: parseInt(rentPrice) || 0,
                    salePrice: parseInt(salePrice) || 0,
                    status: 'available',
                    img
                });
            }

            closeModal('product-modal');
            showNotification('✅ Producto guardado exitosamente', 'success');
            renderAdminProducts(document.getElementById('admin-main-content'));
        }

        function editProduct(id) {
            openProductModal(id);
        }

        function deleteProduct(id) {
            if(confirm('¿Estás seguro de que deseas eliminar este producto?')) {
                state.products = state.products.filter(p => p.id !== id);
                showNotification('✅ Producto eliminado', 'success');
                renderAdminProducts(document.getElementById('admin-main-content'));
            }
        }

        function returnProduct(rentalId) {
            const rental = state.rentals.find(r => r.id === rentalId);
            if(rental) {
                rental.status = 'completed';
                const product = state.products.find(p => p.name === rental.product);
                if(product) {
                    product.status = 'available';
                }
                showNotification('✅ Producto devuelto correctamente', 'success');
                renderAdminDashboard(document.getElementById('admin-main-content'));
            }
        }

        // ==================== UTILITY FUNCTIONS ====================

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

        function renderAdminTickets(container) {
            container.innerHTML = `
                <div class="page-header">
                    <h2 class="page-title">Gestión de Tickets</h2>
                    <button class="btn btn-primary" onclick="openTicketForm()">
                        <i class="ri-add-line"></i> Crear Ticket
                    </button>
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
                    <p class="text-muted">Crea tickets manualmente o genera desde Alquileres / Ventas.</p>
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
            // Setup input validation
            setupNameInputValidation('ticket-client');

            } else {
                document.getElementById('ticket-edit-id').value = '';
            }

            toggleTicketFields();
            showModal('ticket-form-modal');
        }

        function toggleTicketFields() {
            const type = document.getElementById('ticket-type').value;
            const rentalFields = document.getElementById('ticket-rental-fields');
            rentalFields.style.display = type === 'rental' ? 'block' : 'none';
        }

        function handleTicketSubmit(e) {
            e.preventDefault();
            const editId = document.getElementById('ticket-edit-id').value;
            const type = document.getElementById('ticket-type').value;
            const status = document.getElementById('ticket-status').value;
            const client = document.getElementById('ticket-client').value.trim();
            const email = document.getElementById('ticket-email').value.trim();
            const product = document.getElementById('ticket-product').value.trim();
            const total = parseFloat(document.getElementById('ticket-total').value) || 0;
            const now = new Date().toISOString().split('T')[0];

            const details = { total };
            if (type === 'rental') {
                details.start = document.getElementById('ticket-start').value;
                details.end = document.getElementById('ticket-end').value;
                details.pricePerDay = parseFloat(document.getElementById('ticket-price-day').value) || 0;
            }

            if (editId) {
                const ticket = state.tickets.find(t => t.id === editId);
                if (!ticket) return;
                ticket.type = type;
                ticket.status = status;
                ticket.client = client;
                ticket.email = email;
                ticket.product = product;
                ticket.date = type === 'rental' ? details.start : now;
                ticket.details = details;
                showNotification(`✅ Ticket ${editId} actualizado correctamente`, 'success');
            } else {
                const ticketId = 'TK-' + String(state.tickets.length + 1).padStart(3, '0');
                state.tickets.push({
                    id: ticketId,
                    type,
                    product,
                    client,
                    email,
                    date: type === 'rental' ? details.start : now,
                    details,
                    status,
                    createdAt: now
                });
                showNotification(`✅ Ticket ${ticketId} creado para ${client}`, 'success');
            }

            closeModal('ticket-form-modal');
            refreshViews();
        }

        function deleteTicket(ticketId) {
            const idx = state.tickets.findIndex(t => t.id === ticketId);
            if (idx === -1) return;
            state.tickets.splice(idx, 1);
            showNotification(`🗑️ Ticket ${ticketId} eliminado`, 'success');
            refreshViews();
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

        function showModal(modalId) {
            const modal = document.getElementById(modalId);
            if (!modal) {
                return;
            }
            modal.classList.remove('hidden');
            const firstInput = modal.querySelector('input:not([type="hidden"]):not([readonly]), select, textarea');
            if (firstInput) setTimeout(() => firstInput.focus(), 100);
        }

        function handleProductImageError(imgElement) {
            const label = imgElement.dataset.fallback || 'Producto';
            imgElement.onerror = null;
            imgElement.src = `https://placehold.co/900x700/121212/ffe600?text=${encodeURIComponent(label)}`;
        }

        function closeModal(modalId) {
            document.getElementById(modalId)?.classList.add('hidden');
        }

        // Close modals with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m => {
                    closeModal(m.id);
                });
            }
        });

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

        // Close modals on outside click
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
                return;
            }

            if (page === 'client' || page === 'admin') {
                initializeApp();
            }
        }

        document.addEventListener('DOMContentLoaded', bootstrapPage);

