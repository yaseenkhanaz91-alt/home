CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;
CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    description TEXT,
    price DECIMAL(10,2),
    image_url VARCHAR(255),
    category VARCHAR(50)
);
INSERT INTO products (name, description, price, image_url, category) VALUES
('Laptop Pro', 'High performance laptop', 1200.00, 'https://via.placeholder.com/300', 'Electronics'),
('Headphones', 'Noise cancelling', 199.99, 'https://via.placeholder.com/300', 'Electronics'),
('T-Shirt', 'Cotton casual', 29.99, 'https://via.placeholder.com/300', 'Fashion');
