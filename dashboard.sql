-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 20, 2026 at 06:38 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `dashboard`
--

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `domain` varchar(255) DEFAULT NULL,
  `technology_used` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `budget` decimal(15,2) DEFAULT NULL,
  `actual_cost` decimal(15,2) DEFAULT NULL,
  `final_price` decimal(15,2) DEFAULT NULL,
  `profit` decimal(15,2) DEFAULT NULL,
  `resources_used` varchar(255) DEFAULT NULL,
  `procurement_cost` decimal(15,2) DEFAULT NULL,
  `outsourcing_cost` decimal(15,2) DEFAULT NULL,
  `requirement_cost` decimal(15,2) DEFAULT NULL,
  `design_cost` decimal(15,2) DEFAULT NULL,
  `coding_cost` decimal(15,2) DEFAULT NULL,
  `testing_cost` decimal(15,2) DEFAULT NULL,
  `maintenance_cost` decimal(15,2) DEFAULT NULL,
  `miscellaneous_cost` decimal(15,2) DEFAULT NULL,
  `competitor` varchar(255) DEFAULT NULL,
  `customer_budget` decimal(15,2) DEFAULT NULL,
  `timeline_planned` varchar(100) DEFAULT NULL,
  `actual_duration` varchar(100) DEFAULT NULL,
  `key_takeaways` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `domain`, `technology_used`, `description`, `budget`, `actual_cost`, `final_price`, `profit`, `resources_used`, `procurement_cost`, `outsourcing_cost`, `requirement_cost`, `design_cost`, `coding_cost`, `testing_cost`, `maintenance_cost`, `miscellaneous_cost`, `competitor`, `customer_budget`, `timeline_planned`, `actual_duration`, `key_takeaways`) VALUES
(1, 'PayTrack Pro', 'Finance', 'React + Node.js', 'Automated payroll and tax filing system for mid-sized enterprises', 850000.00, 780000.00, 1050000.00, 270000.00, '6 developers, 1 QA, 1 PM', 45000.00, 30000.00, 40000.00, 70000.00, 280000.00, 90000.00, 80000.00, 25000.00, 'QuickBooks', 1100000.00, '8 months', '7.5 months', 'Early delivery helped client onboard before fiscal year'),
(2, 'MediConnect', 'Healthcare', 'Angular + Django', 'Patient record management and appointment scheduling platform', 620000.00, 600000.00, 800000.00, 200000.00, '5 developers, 2 QA, 1 PM', 35000.00, 25000.00, 30000.00, 55000.00, 200000.00, 75000.00, 60000.00, 20000.00, 'Practo', 850000.00, '7 months', '7 months', 'HIPAA compliance added scope but managed within budget'),
(3, 'EduSphere', 'Education', 'Vue.js + Flask', 'Online learning platform with live classes and progress tracking', 500000.00, 470000.00, 650000.00, 180000.00, '4 developers, 1 QA, 1 designer', 28000.00, 15000.00, 25000.00, 50000.00, 160000.00, 0.00, 0.00, 18000.00, 'Teachable', 700000.00, '6 months', '6 months', 'Strong UI feedback from beta users, retention high'),
(4, 'LogiRoute', 'Logistics', 'React + Spring Boot', 'Real-time fleet tracking and delivery route optimization system', 950000.00, 910000.00, 1200000.00, 290000.00, '7 developers, 2 QA, 1 PM', 60000.00, 40000.00, 50000.00, 80000.00, 320000.00, 100000.00, 90000.00, 30000.00, 'FarEye', 1300000.00, '10 months', '10.5 months', 'Minor delay due to GPS API integration issues'),
(5, 'RetailIQ', 'Retail', 'Next.js + FastAPI', 'Inventory and sales analytics dashboard for retail chains', 420000.00, 390000.00, 560000.00, 170000.00, '4 developers, 1 QA', 22000.00, 18000.00, 20000.00, 40000.00, 140000.00, 55000.00, 45000.00, 15000.00, 'Zoho Inventory', 600000.00, '5 months', '4.5 months', 'Client expanded license to 3 additional branches'),
(6, 'SecureVault', 'Cybersecurity', 'React + Go', 'Enterprise password manager with role-based access control', 700000.00, 680000.00, 950000.00, 270000.00, '5 developers, 2 QA, 1 security analyst', 40000.00, 35000.00, 35000.00, 65000.00, 230000.00, 85000.00, 70000.00, 22000.00, 'LastPass Enterprise', 1000000.00, '7 months', '7 months', 'Zero critical vulnerabilities in final security audit'),
(7, 'BuildDesk', 'Construction', 'Angular + Node.js', 'Project estimation and contractor management tool for builders', 380000.00, 360000.00, 500000.00, 140000.00, '3 developers, 1 QA, 1 designer', 20000.00, 12000.00, 18000.00, 0.00, 0.00, 0.00, 0.00, 12000.00, 'Procore', 550000.00, '5 months', '5 months', 'First construction-domain product, good reference client gained'),
(8, 'HRPulse', 'Human Resources', 'React + Ruby on Rails', 'End-to-end HR platform covering recruitment, appraisals and payroll', 730000.00, 700000.00, 920000.00, 220000.00, '6 developers, 1 QA, 1 PM', 38000.00, 28000.00, 36000.00, 62000.00, 240000.00, 78000.00, 65000.00, 20000.00, 'Darwinbox', 980000.00, '8 months', '8 months', 'Appraisal module most appreciated, upsell opportunity identified'),
(9, 'AgriSense', 'Agriculture', 'Flutter + Django', 'Mobile app for crop monitoring using IoT sensor data and weather APIs', 290000.00, 275000.00, 400000.00, 125000.00, '3 developers, 1 QA, 1 IoT specialist', 18000.00, 10000.00, 14000.00, 28000.00, 0.00, 0.00, 0.00, 10000.00, 'CropIn', 430000.00, '4 months', '4 months', 'Pilot with 200 farmers showed 18% yield improvement reported'),
(10, 'LegalEase', 'Legal', 'Vue.js + Node.js', 'Document automation and case management system for law firms', 550000.00, 520000.00, 720000.00, 200000.00, '4 developers, 1 QA, 1 legal consultant', 30000.00, 22000.00, 27000.00, 52000.00, 175000.00, 68000.00, 58000.00, 18000.00, 'Clio', 780000.00, '6 months', '5.5 months', 'Template library became key differentiator over competitor');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
