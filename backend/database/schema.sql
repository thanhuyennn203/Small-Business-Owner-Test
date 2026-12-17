-- Create sample database
CREATE DATABASE sbo_sample CHARACTER SET utf8mb4;

-- Select database
USE sbo_sample;

-- Create categories table
CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE
);