-- Script para crear la base de datos SportRent
-- Esquema reconciliado con la BD real actual

CREATE DATABASE IF NOT EXISTS sportrent CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sportrent;

CREATE TABLE IF NOT EXISTS users (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(120) COLLATE utf8mb4_unicode_ci NOT NULL,
    email VARCHAR(190) COLLATE utf8mb4_unicode_ci NOT NULL,
    password_hash VARCHAR(255) COLLATE utf8mb4_unicode_ci NOT NULL,
    role ENUM('admin','client') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'client',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY email (email)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS products (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(180) COLLATE utf8mb4_unicode_ci NOT NULL,
    category ENUM('Fútbol','Baloncesto','Tenis','Gimnasio','Ciclismo') COLLATE utf8mb4_unicode_ci NOT NULL,
    type ENUM('rental','sale','both') COLLATE utf8mb4_unicode_ci NOT NULL,
    rent_price DECIMAL(10,2) DEFAULT '0.00',
    sale_price DECIMAL(10,2) DEFAULT '0.00',
    status ENUM('available','rented','unavailable') COLLATE utf8mb4_unicode_ci DEFAULT 'available',
    image_url TEXT COLLATE utf8mb4_unicode_ci,
    stock INT DEFAULT '0',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS rentals (
    id INT NOT NULL AUTO_INCREMENT,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status ENUM('active','completed','cancelled') COLLATE utf8mb4_unicode_ci DEFAULT 'active',
    price_per_day DECIMAL(10,2) DEFAULT '0.00',
    total DECIMAL(10,2) DEFAULT '0.00',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY fk_rentals_user (user_id),
    KEY fk_rentals_product (product_id),
    CONSTRAINT fk_rentals_product FOREIGN KEY (product_id) REFERENCES products (id),
    CONSTRAINT fk_rentals_user FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sales (
    id INT NOT NULL AUTO_INCREMENT,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT DEFAULT '1',
    unit_price DECIMAL(10,2) DEFAULT '0.00',
    total DECIMAL(10,2) DEFAULT '0.00',
    status ENUM('completed','cancelled','refunded') COLLATE utf8mb4_unicode_ci DEFAULT 'completed',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY fk_sales_user (user_id),
    KEY fk_sales_product (product_id),
    CONSTRAINT fk_sales_product FOREIGN KEY (product_id) REFERENCES products (id),
    CONSTRAINT fk_sales_user FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tickets (
    id INT NOT NULL AUTO_INCREMENT,
    code VARCHAR(20) COLLATE utf8mb4_unicode_ci NOT NULL,
    type ENUM('rental','sale') COLLATE utf8mb4_unicode_ci NOT NULL,
    user_id INT NOT NULL,
    rental_id INT DEFAULT NULL,
    sale_id INT DEFAULT NULL,
    status ENUM('active','pending','completed') COLLATE utf8mb4_unicode_ci NOT NULL,
    total DECIMAL(10,2) DEFAULT '0.00',
    created_by ENUM('admin','client') COLLATE utf8mb4_unicode_ci NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY code (code),
    KEY fk_tickets_rental (rental_id),
    KEY fk_tickets_sale (sale_id),
    KEY idx_tickets_user (user_id),
    CONSTRAINT fk_tickets_rental FOREIGN KEY (rental_id) REFERENCES rentals (id),
    CONSTRAINT fk_tickets_sale FOREIGN KEY (sale_id) REFERENCES sales (id),
    CONSTRAINT fk_tickets_user FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Datos de ejemplo opcionales para productos
INSERT INTO products (name, category, type, rent_price, sale_price, image_url, stock) VALUES
('Balón Profesional', 'Fútbol', 'both', 60000.00, 480000.00, 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55', 10),
('Raqueta Carbon Pro', 'Tenis', 'rental', 100000.00, 0.00, 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6', 5),
('Set de Pesas', 'Gimnasio', 'sale', 0.00, 320000.00, 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd', 3),
('Bicicleta Mountain Bike', 'Ciclismo', 'both', 120000.00, 1800000.00, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64', 7),
('Balón de Baloncesto', 'Baloncesto', 'rental', 45000.00, 0.00, 'https://images.unsplash.com/photo-1504521174035-463bde8b7e3f', 8),
('Espinilleras Pro', 'Fútbol', 'sale', 0.00, 140000.00, 'https://images.unsplash.com/photo-1574482620811-1aa16ffe3c82', 15),
('Zapatillas Running', 'Gimnasio', 'sale', 0.00, 420000.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff', 20),
('Casco de Ciclismo', 'Ciclismo', 'sale', 0.00, 280000.00, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64', 12);
