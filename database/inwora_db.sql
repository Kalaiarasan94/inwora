-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 31, 2026 at 10:38 PM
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
-- Database: `inwora_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `daily_rates`
--

CREATE TABLE `daily_rates` (
  `id` int(11) NOT NULL,
  `rate_date` date NOT NULL,
  `gold_24k` decimal(10,2) DEFAULT NULL,
  `gold_22k` decimal(10,2) DEFAULT NULL,
  `gold_18k` decimal(10,2) DEFAULT NULL,
  `silver` decimal(10,2) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `daily_rates`
--

INSERT INTO `daily_rates` (`id`, `rate_date`, `gold_24k`, `gold_22k`, `gold_18k`, `silver`, `created_at`) VALUES
(1, '2026-05-29', NULL, 14700.00, 12000.00, 310.00, '2026-05-29 20:33:42'),
(2, '2026-05-31', 15000.00, 14500.00, 14000.00, 350.00, '2026-05-31 19:08:23');

-- --------------------------------------------------------

--
-- Table structure for table `subscription_plans`
--

CREATE TABLE `subscription_plans` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `description` text NOT NULL,
  `features` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`features`)),
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `subscription_plans`
--

INSERT INTO `subscription_plans` (`id`, `name`, `price`, `description`, `features`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Trial', 1999.00, 'Generate professional posters in seconds\nAccess basic templates and design tools\nPerfect for beginners and small projects', '[\"Branded Posters\",\"Live Gold Rates\",\"7-Day Access\"]', 1, '2026-05-31 19:21:14', '2026-05-31 19:26:16'),
(2, 'Premium', 2999.00, 'Create more posters with higher usage limits\nUnlock premium templates and design elements\nIdeal for growing businesses and creators', '[\"Branded Posters\",\"Live Gold Rates\",\"Silver Values\",\"Custom Logo Support\",\"24/7 Support\"]', 1, '2026-05-31 19:21:14', '2026-05-31 19:26:21');

-- --------------------------------------------------------

--
-- Table structure for table `templates`
--

CREATE TABLE `templates` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `category` enum('daily_rate','festival','bridal','offer') DEFAULT 'daily_rate',
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `company_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `address` text NOT NULL,
  `tagline` varchar(255) DEFAULT NULL,
  `logo_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `subscription_plan` enum('trial','premium') DEFAULT 'trial',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `password` varchar(255) NOT NULL,
  `poster_url` varchar(255) DEFAULT NULL,
  `is_deleted` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `company_name`, `email`, `password_hash`, `phone`, `address`, `tagline`, `logo_url`, `is_active`, `subscription_plan`, `created_at`, `updated_at`, `password`, `poster_url`, `is_deleted`) VALUES
(1, 'Test Jewellery', 'test@example.com', '', '1234567890', 'Test Address', 'Best Gold', NULL, 1, '', '2026-05-30 13:44:59', '2026-05-31 19:52:54', 'password123', NULL, 0),
(2, 'kalai jewellery', 'kalai@gmail.com', '123456', '7338974784', 'madurai  india', 'love', 'http://192.168.1.6:5000/uploads/logos/logo-1780255064750-591000231.ico', 1, 'trial', '2026-05-31 19:02:22', '2026-05-31 20:37:33', '123456', 'http://192.168.1.6:5000/uploads/posters/posterImage-1780259853380-114627802.png', 0);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `daily_rates`
--
ALTER TABLE `daily_rates`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `rate_date` (`rate_date`);

--
-- Indexes for table `subscription_plans`
--
ALTER TABLE `subscription_plans`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `templates`
--
ALTER TABLE `templates`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `daily_rates`
--
ALTER TABLE `daily_rates`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `subscription_plans`
--
ALTER TABLE `subscription_plans`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `templates`
--
ALTER TABLE `templates`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
