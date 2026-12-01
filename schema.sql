CREATE DATABASE IF NOT EXISTS everestairline
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE everestairline;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  phone VARCHAR(30) NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS airports (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code CHAR(3) NOT NULL UNIQUE,
  city VARCHAR(80) NOT NULL,
  country VARCHAR(80) NOT NULL,
  name VARCHAR(180) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS aircraft (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  model VARCHAR(100) NOT NULL,
  registration VARCHAR(30) NOT NULL UNIQUE,
  capacity INT UNSIGNED NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'In service'
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS flights (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  flight_number VARCHAR(20) NOT NULL,
  origin_code CHAR(3) NOT NULL,
  destination_code CHAR(3) NOT NULL,
  aircraft_model VARCHAR(100) NOT NULL,
  aircraft_image VARCHAR(500) NULL,
  departure_time CHAR(5) NOT NULL,
  arrival_time CHAR(5) NOT NULL,
  duration VARCHAR(20) NOT NULL,
  stops VARCHAR(30) NOT NULL DEFAULT 'Non-stop',
  fare DECIMAL(10,2) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Scheduled',
  flight_date DATE NULL,
  UNIQUE KEY unique_flight (flight_number, flight_date),
  INDEX idx_origin_destination (origin_code, destination_code)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS bookings (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reference VARCHAR(20) NOT NULL UNIQUE,
  user_id INT UNSIGNED NULL,
  flight_id INT UNSIGNED NOT NULL,
  passenger_name VARCHAR(100) NOT NULL,
  passenger_email VARCHAR(190) NOT NULL,
  passenger_phone VARCHAR(30) NULL,
  seat_numbers VARCHAR(100) NULL,
  baggage_kg INT UNSIGNED NOT NULL DEFAULT 15,
  payment_method VARCHAR(40) NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Confirmed',
  checked_in BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (flight_id) REFERENCES flights(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

INSERT INTO airports (code, city, country, name) VALUES
  ('BOM', 'Mumbai', 'India', 'Chhatrapati Shivaji Maharaj International'),
  ('DXB', 'Dubai', 'United Arab Emirates', 'Dubai International Airport'),
  ('DEL', 'Delhi', 'India', 'Indira Gandhi International'),
  ('KTM', 'Kathmandu', 'Nepal', 'Tribhuvan International'),
  ('LHR', 'London', 'United Kingdom', 'Heathrow Airport')
ON DUPLICATE KEY UPDATE city=VALUES(city);

INSERT INTO flights
  (flight_number, origin_code, destination_code, aircraft_model, aircraft_image, departure_time, arrival_time, duration, stops, fare)
VALUES
  ('EV 218', 'BOM', 'DXB', 'Airbus A320neo', 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=360&q=80', '06:20', '08:45', '2h 25m', 'Non-stop', 6500),
  ('EV 406', 'BOM', 'LHR', 'Boeing 737 MAX 8', 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?auto=format&fit=crop&w=360&q=80', '11:35', '14:15', '2h 40m', 'Non-stop', 8250),
  ('EV 732', 'DEL', 'KTM', 'Airbus A321neo', 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=360&q=80', '18:10', '21:05', '2h 55m', '1 stop', 5850)
ON DUPLICATE KEY UPDATE
  departure_time=VALUES(departure_time),
  arrival_time=VALUES(arrival_time),
  fare=VALUES(fare);
